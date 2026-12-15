import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "@/lib/portfolio-work";
import ProjectVisual from "@/components/ProjectVisual";

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return { title: "Work not found" };
  const canonical = `/work/${item.slug}`;
  return {
    title: item.title,
    description: item.short,
    alternates: { canonical },
    openGraph: { title: item.title, description: item.short, type: "article", url: canonical },
    twitter: { card: "summary_large_image", title: item.title, description: item.short },
  };
}

export default async function WorkDetail({ params }) {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <div className="portfolio-v3 case-v3">
      <header className="v3-header">
        <Link className="v3-brand" href="/"><span>ZN</span><small>GEOGRAPHER / SYSTEMS ARCHITECT</small></Link>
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
          <div className={`case-v3-art v3-project--${item.slug}`}><ProjectVisual slug={item.slug}/><span>{item.number} / FIELD SYSTEM</span></div>
        </section>
        <section className="case-v3-contribution">
          <span>MY CONTRIBUTION</span><strong>{item.role}</strong>
        </section>
        <section className="case-v3-system-question" aria-labelledby="case-system-question">
          <div><span>THE SYSTEM QUESTION</span><h2 id="case-system-question">What is this work trying to make possible?</h2></div>
          <p>{item.thesis}</p>
        </section>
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
      <footer className="v3-footer"><Link className="v3-brand" href="/"><span>ZN</span><small>ZULQARNAIN YUSUF NADABO</small></Link><span>GEOGRAPHER · INSTITUTIONAL SYSTEMS ARCHITECT</span><Link href="/#work">BACK TO WORK ↑</Link></footer>
    </div>
  );
}
