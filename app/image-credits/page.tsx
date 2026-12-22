import type { Metadata } from "next";

export const metadata: Metadata = { title: "Image Credits" };

const credits = [
  { use: "Glasses and cups", title: "Plastic cups", author: "Daniel Case", license: "CC BY-SA 3.0 / GFDL", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Plastic_cups.jpg" },
  { use: "Plastic containers", title: "Plastic Pactiv food container", author: "BrokenSphere", license: "CC BY 3.0 / GFDL", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:Plastic_Pactiv_food_container.JPG" },
  { use: "Spoons and cutlery", title: "Bamboo fork, knife and spoon", author: "Cupofjoy", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Fork,_knife_and_spoon_made_of_bamboo_on_a_plate.jpg" },
  { use: "Plates", title: "Paper plates – isolated", author: "Alanthebox", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Paper_plates_-_isolated.png" },
  { use: "Food-container lids", title: "Polypropylene lid", author: "Mk2010", license: "CC BY-SA 3.0 / GFDL", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Polypropylene_lid.JPG" },
  { use: "Styrofoam packaging", title: "Polystyrene takeout containers", author: "Hiparklary", license: "CC BY-SA 3.0 / GFDL", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Polystrenefoamtakeout.jpg" },
  { use: "Jars", title: "Hemp-plastic jars", author: "JeremiahDutton", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Grams_Jar_Nicer_photo.jpg" },
  { use: "Aluminium containers", title: "Aluminium takeout tray with cover", author: "SKopp", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Aluminium_take-out_food_tray_with_cover.jpg" },
  { use: "Biodegradable packaging", title: "Cornstarch containers", author: "Baminnick", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Empty_BJ%27s_Cornstarch_Containers.jpg" },
  { use: "Kraft packaging", title: "Oyster pail", author: "dslrninja", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:Oysterpail.jpg" },
];

export default function ImageCreditsPage() {
  return <section className="section page-section"><div className="page-heading"><span className="eyebrow">OPEN-LICENSE MEDIA</span><h1>Image credits</h1><p>Product-category photographs are sourced from Wikimedia Commons. Images are displayed without modification apart from responsive sizing and cropping.</p></div><div className="credits-list">{credits.map((credit) => <article key={credit.source}><div><small>{credit.use}</small><h2>{credit.title}</h2><p>Creator: {credit.author} · License: <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a></p></div><a className="text-link" href={credit.source} target="_blank" rel="noreferrer">View source</a></article>)}</div></section>;
}
