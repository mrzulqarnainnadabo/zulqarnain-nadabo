import AtlasExplorer from "@/components/AtlasExplorer";

export const metadata = {
  title: "The Living Atlas",
  description: "Explore the Earth through geographic context, spatial scale, satellite imagery and evidence provenance. A geospatial research experience by Zulqarnain Yusuf Nadabo.",
  alternates: { canonical: "https://zulqarnain-nadabo.vercel.app/atlas" },
  openGraph: {
    title: "The Living Atlas — Zulqarnain Yusuf Nadabo",
    description: "Geography, spatial intelligence and evidence in an interactive global environment.",
    type: "website",
  },
};

export default function AtlasPage() {
  return <AtlasExplorer />;
}
