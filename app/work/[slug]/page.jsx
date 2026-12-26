import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { work } from "@/lib/portfolio-work";
import ProjectVisual from "@/components/ProjectVisual";

const siteUrl = "https://zulqarnain-nadabo.vercel.app";
const personId = `${siteUrl}/#person`;
const featuredSlugs = new Set([
  "iseyc",
  "civic-intelligence",
  "hubil",
  "cng-transition",
  "sigma-geo",
  "living-atlas",
  "geospatial-workflows",
]);

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return { title: "Work not found", robots: { index: false, follow: false } };

  const canonical = `${siteUrl}/work/${item.slug}`;
  const isFeatured = featuredSlugs.has(item.slug);
  return {
    title: item.title,
    description: item.short,
    alternates: { canonical },
    robots: { index: isFeatured, follow: true },
    openGraph: {
      type: "article",
      url: canonical,
      title: item.title,
      description: item.short,
      images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Zulqarnain Yusuf Nadabo — institutional architecture, research and digital systems" }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.short,
      images: ["/og.svg"],
    },
  };
}

export default async function WorkDetail({ params }) {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const canonical = `${siteUrl}/work/${item.slug}`;
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: item.title,
    description: item.short,
    articleSection: item.category,
    author: { "@id": personId },
    publisher: { "@id": personId },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    isPartOf: { "@type": "WebSite", "@id": `${siteUrl}/#website` },
    inLanguage: "en",
  };

  const detailCapture = item.slug === "blush"
    ? { alt: "Blush by Lamims seasonal collection grid with real campaign looks.", caption: "Collection detail" }
    : item.slug === "summit"
      ? { alt: "The Summit Collections catalogue grid with product imagery and review states.", caption: "Catalogue detail" }
      : { alt: "The Reflection Room guided participant form, showing one reflection question at a time.", caption: "Guided reflection step" };

  return (
    <div className="portfolio-v3 case-v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }} />
      <header className="v3-header">
        <Link className="v3-brand" href="/"><span>ZN</span><small>INSTITUTIONAL ARCHITECT / RESEARCH / SYSTEMS</small></Link>
        <nav aria-label="Case study navigation"><Link href="/#work">All work</Link><Link href="/atlas">Living Atlas</Link><Link href="/#contact">Contact</Link></nav>
      </header>
      <main id="main">
        <section className="case-v3-hero">
          <div className="case-v3-copy">
            <Link className="case-v3-back" href="/#work">← SELECTED WORK</Link>
            <p className="v3-kicker">{item.number} / {item.category}</p>
            <h1>{item.title}</h1>
            <p className="case-v3-summary">{item.short}</p>
            <div className="case-v3-status"><span>STAGE</span><strong>{item.status}</strong></div>
          </div>
          <div className={`case-v3-art v3-project--${item.slug}`}><ProjectVisual slug={item.slug}/><span>{item.number} / {item.slug === "geospatial-workflows" ? "CAPABILITY PROFILE" : item.slug === "cng-transition" ? "ACADEMIC RESEARCH / EVIDENCE REVIEW" : ["living-atlas", "sigma-geo"].includes(item.slug) ? "RESEARCH PROTOTYPE" : ["blush", "summit", "from-girlhood-to-greatness"].includes(item.slug) ? "LIVE PREVIEW" : "SYSTEM CASE STUDY"}</span></div>
        </section>
        <section className="case-v3-contribution">
          <span>MY CONTRIBUTION</span><strong>{item.role}</strong>
        </section>
        {["blush", "summit", "from-girlhood-to-greatness"].includes(item.slug) && (
          <section className="case-v3-gallery" aria-label="Responsive product screenshots">
            <div className="case-v3-gallery-heading"><span>REAL INTERFACE CAPTURES</span><span>DESKTOP / MOBILE</span></div>
            <div className="case-v3-gallery-grid">
              <figure className="case-v3-gallery-desktop">
                <Image src={`/work/${item.slug}-desktop.webp`} alt={`Desktop view of ${item.title}.`} width={1000} height={694} sizes="(max-width: 640px) 70vw, 75vw" loading="lazy" />
                <figcaption>Desktop experience</figcaption>
              </figure>
              <figure className="case-v3-gallery-mobile">
                <Image src={`/work/${item.slug}-mobile.webp`} alt={`Mobile view of ${item.title}.`} width={351} height={760} sizes="(max-width: 640px) 28vw, 210px" loading="lazy" />
                <figcaption>Mobile experience</figcaption>
              </figure>
              <figure className="case-v3-gallery-detail">
                <Image src={`/work/${item.slug}-detail.webp`} alt={detailCapture.alt} width={1000} height={625} sizes="(max-width: 640px) 100vw, 90vw" loading="lazy" />
                <figcaption>{detailCapture.caption}</figcaption>
              </figure>
            </div>
          </section>
        )}
        <section className="case-v3-flow" aria-label="Project workflow">
          <p className="v3-kicker">SYSTEM / PROCESS</p>
          <div>{item.diagram.map((step,index)=><div key={step}><small>0{index+1}</small><strong>{step}</strong></div>)}</div>
        </section>
        <section className="case-v3-details">
          <details>
            <summary>Project notes <span>＋</span></summary>
            <div className="case-v3-notes">
              <div className="case-v3-thesis"><span>DESIGN QUESTION</span><p>{item.thesis}</p></div>
              {item.sections.map((section,index)=><article key={section.heading}><span>0{index+1}</span><div><h2>{section.heading}</h2>{section.body&&<p>{section.body}</p>}{section.bullets&&<ul>{section.bullets.map(line=><li key={line}>{line}</li>)}</ul>}</div></article>)}
            </div>
          </details>
          <details>
            <summary>Evidence &amp; limitations <span>＋</span></summary>
            <ul className="case-v3-limits">{item.limits.map(line=><li key={line}>{line}</li>)}</ul>
          </details>
        </section>
        <section className="case-v3-references">
          <div><p className="v3-kicker">REFERENCES / LIVE WORK</p><h2>Go to the source.</h2></div>
          <div>{item.links.map((link)=><a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label}<span>↗</span></a>)}</div>
        </section>
      </main>
      <footer className="v3-footer"><Link className="v3-brand" href="/"><span>ZN</span><small>ZULQARNAIN YUSUF NADABO</small></Link><span>INSTITUTIONAL ARCHITECT · RESEARCH &amp; STRATEGY · DIGITAL SYSTEMS</span><Link href="/#work">BACK TO WORK ↑</Link></footer>
    </div>
  );
}
