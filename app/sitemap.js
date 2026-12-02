export const dynamic = 'force-static';

const siteUrl = 'https://zulqarnain-nadabo.vercel.app';

export default function sitemap() {
  return [
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/atlas`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];
}
