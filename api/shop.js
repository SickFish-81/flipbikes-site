// GET /api/shop — what the browser needs to draw the shop: whether ordering
// is switched on, each product's price, and shipping rates.
//
// STOCK IS NOT SHOWN OR ENFORCED (Ben, 7 Dec 2026: "change this so stock isn't
// attached and the order still goes through"). A buyer was held to the one G3
// the stock count said was left, when Craig makes them to order. Every product
// goes out as stock: null, which the shop's JS already reads as "not tracked":
// no "Only N left", no "Out of stock", and the cart allows up to maxQty.
// The count is still taken down when an order is paid, so Craig can see it.
//
// "enabled" is false until STRIPE_SECRET_KEY is set in Vercel. While it's
// false the site's JS adds no buttons and no cart link, so the pages look
// exactly as they did before ecommerce — it's the launch switch.

import { PRODUCTS, MAX_QTY_PER_LINE } from "./_lib/catalog.js";
import { placesConfigured } from "./_lib/places.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).send("Method not allowed");

  const enabled = Boolean(process.env.STRIPE_SECRET_KEY);

  res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=60");
  return res.status(200).json({
    enabled,
    maxQty: MAX_QTY_PER_LINE,
    addressSearch: placesConfigured(), // false = the cart page shows manual address fields
    products: PRODUCTS.map((p) => ({
      sku: p.sku,
      name: p.name,
      price: p.price,
      stock: null, // not tracked on the website: see the note at the top
    })),
  });
}
