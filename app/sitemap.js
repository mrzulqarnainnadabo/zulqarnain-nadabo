import { work } from "@/lib/portfolio-work";

const siteUrl = "https://zulqarnain-nadabo.vercel.app";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/atlas`, changeFrequency: "monthly", priority: 0.85 },
    ...work.map((item) => ({
      url: `${siteUrl}/work/${item.slug}`,
      changeFrequency: "quarterly",
      priority: 0.7,
    })),
  ];
}
