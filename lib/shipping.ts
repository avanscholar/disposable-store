export const FREE_DELIVERY_KM = 5;
export const SHIPPING_RATE_PER_KM = 10;

export function calculateShipping(distanceKm: number) {
  const safeDistance = Number.isFinite(distanceKm) ? Math.max(0, distanceKm) : 0;
  if (safeDistance <= FREE_DELIVERY_KM) return 0;
  return Math.round((safeDistance - FREE_DELIVERY_KM) * SHIPPING_RATE_PER_KM);
}
