import './globals.css';
import './portfolio.css';
import './visual-system.css';
const url = 'https://zulqarnain-nadabo.vercel.app';
const title = 'Zulqarnain Yusuf Nadabo | Institutional Architect, Research & Digital Systems';
const description = 'Institutional architect working across governance, research and strategy, operating models and digital systems. Explore institutional architecture, public-interest intelligence, sustainability research and digital products.';
const personId = `${url}/#person`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Zulqarnain Yusuf Nadabo',
      url: url,
      jobTitle: 'Institutional Architect',
      description: 'Institutional architect and geographer serving as National President of ISEYC and Managing Director of Hubil Group. His work connects governance, research and strategy, spatial evidence and digital systems to practical institutional design.',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'NG',
      },
      sameAs: [
        'https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/',
        'https://github.com/mrzulqarnainnadabo',
        'https://x.com/nain_nadabo',
      ],
      knowsAbout: [
        'Institutional architecture',
        'Governance design',
        'Research and strategy',
        'Policy analysis',
        'Operating models',
        'Programme design',
        'Digital transformation',
        'Data and intelligence systems',
        'Sustainability research',
        'Geographic information systems',
        'Spatial analysis',
        'Artificial intelligence evaluation',
        'Research methodology',
      ],
      affiliation: [
        { '@type': 'Organization', name: 'Initiative for Sustainable Evolution for Youth and Community (ISEYC)' },
        { '@type': 'Organization', name: 'Hubil Group' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      url: url,
      name: 'Zulqarnain Yusuf Nadabo',
      description,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${url}/#profile`,
      url: url,
      name: title,
      mainEntity: { '@id': personId },
      isPartOf: { '@id': `${url}/#website` },
    },
  ],
};

export const metadata = {
  metadataBase: new URL(url),
  title: {
    default: title,
    template: '%s | Zulqarnain Yusuf Nadabo',
  },
  description,
  applicationName: 'Zulqarnain Yusuf Nadabo',
  alternates: { canonical: url },
  openGraph: {
    type: 'profile',
    url: url,
    title,
    description,
    siteName: 'Zulqarnain Yusuf Nadabo',
    images: [{ url: '/og.svg', width: 1200, height: 630, alt: 'Zulqarnain Yusuf Nadabo, Systems Architect' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport = { themeColor: '#171d20', width: 'device-width', initialScale: 1 };

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (systemDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-cream focus:px-3 focus:py-2">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
