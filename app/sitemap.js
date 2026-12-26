const siteUrl = "https://zulqarnain-nadabo.vercel.app";

// Only publish pages that are part of the current, intentionally curated portfolio.
// Older client/storefront case studies remain accessible by direct link but are not
// promoted as orphan search landing pages.
const publicRoutes = [
  "",
  "/atlas",
  "/work/iseyc",
  "/work/civic-intelligence",
  "/work/hubil",
  "/work/cng-transition",
  "/work/sigma-geo",
  "/work/living-atlas",
  "/work/geospatial-workflows",
];

export const dynamic = "force-static";

export default function sitemap() {
  return publicRoutes.map((route, index) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: index === 0 ? "monthly" : "quarterly",
    priority: index === 0 ? 1 : route === "/atlas" ? 0.85 : 0.75,
  }));
}
