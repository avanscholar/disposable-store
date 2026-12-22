import { NextResponse } from "next/server";
import Stripe from "stripe";
import { products } from "@/lib/products";
import { getUnitPrice } from "@/lib/pricing";
import { calculateShipping } from "@/lib/shipping";

type RequestItem = { productId: string; quantity: number };

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local." }, { status: 503 });
    const { items, distanceKm = 0 } = await request.json() as { items: RequestItem[]; distanceKm: number };
    if (!Array.isArray(items) || !items.length) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    if (!Number.isFinite(distanceKm) || distanceKm < 0 || distanceKm > 500) return NextResponse.json({ error: "Enter a valid delivery distance between 0 and 500 km." }, { status: 400 });
    const validated = items.map(({ productId, quantity }) => {
      const product = products.find((candidate) => candidate.id === productId);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) throw new Error("Invalid product or quantity.");
      return { product, quantity };
    });
    const shipping = calculateShipping(distanceKm);
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      allow_promotion_codes: true,
      billing_address_collection: "required",
      shipping_address_collection: { allowed_countries: ["IN"] },
      line_items: [
        ...validated.map(({ product, quantity }) => ({ quantity, price_data: { currency: "inr", unit_amount: Math.round(getUnitPrice(product, quantity) * 100), product_data: { name: product.name, description: `${product.packSize} pieces per ${product.unitLabel}`, metadata: { productId: product.id } } } })),
        ...(shipping ? [{ quantity: 1, price_data: { currency: "inr", unit_amount: Math.round(shipping * 100), product_data: { name: `Delivery (${distanceKm} km)` } } }] : []),
      ],
      metadata: { distanceKm: String(distanceKm), cart: JSON.stringify(validated.map(({ product, quantity }) => ({ productId: product.id, quantity }))) },
      success_url: `${siteUrl}/account?checkout=success`,
      cancel_url: `${siteUrl}/cart?checkout=cancelled`,
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to start checkout." }, { status: 400 });
  }
}
