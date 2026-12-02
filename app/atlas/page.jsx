import AtlasExplorer from "@/components/AtlasExplorer";

export const metadata = {
  title: "The Living Atlas",
  description: "Explore the Earth through geographic context, spatial scale and evidence provenance. A geospatial portfolio experience by Zulqarnain Yusuf Nadabo.",
  alternates: { canonical: "https://zulqarnain-nadabo.vercel.app/atlas" },
  openGraph: {
    title: "The Living Atlas — Zulqarnain Yusuf Nadabo",
    description: "Geography, spatial intelligence and evidence in one interactive environment.",
    type: "website",
  },
};

export default function AtlasPage() {
  return <AtlasExplorer />;
}
