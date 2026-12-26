import AtlasExplorer from "@/components/AtlasExplorer";

const siteUrl = "https://zulqarnain-nadabo.vercel.app";

export const metadata = {
  title: "The Living Atlas | Geospatial Research & Evidence",
  description: "Explore geographic context, spatial scale, satellite imagery and evidence provenance in a research prototype by Zulqarnain Yusuf Nadabo.",
  alternates: { canonical: `${siteUrl}/atlas` },
  openGraph: {
    title: "The Living Atlas — Geospatial Research & Evidence",
    description: "An interactive research experience for exploring place, spatial context and the limits of geographic data.",
    url: `${siteUrl}/atlas`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Living Atlas | Zulqarnain Yusuf Nadabo",
    description: "Geography, spatial intelligence and evidence in an interactive global environment.",
    images: ["/og.svg"],
  },
};

export default function AtlasPage() {
  return <AtlasExplorer />;
}
