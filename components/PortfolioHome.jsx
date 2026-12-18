import Link from "next/link";
import { work } from "@/lib/portfolio-work";
import AtlasExplorer from "@/components/AtlasExplorer";
import ProjectVisual from "@/components/ProjectVisual";

const projects = [
  { slug: "blush", number: "01", category: "FASHION / DIGITAL COMMERCE", title: "Blush by Lamims", summary: "An editorial storefront built around campaign storytelling and collection discovery.", stage: "CAMPAIGN PREVIEW" },
  { slug: "summit", number: "02", category: "STOREFRONT / E-COMMERCE", title: "The Summit Collections", summary: "A premium modest-fashion storefront shaped around product presentation and mobile browsing.", stage: "FOUNDER REVIEW PREVIEW" },
  { slug: "from-girlhood-to-greatness", number: "03", category: "DIGITAL EXPERIENCE", title: "From Girlhood to Greatness", summary: "A guided reflection experience that carries an event into participant learning and follow-up.", stage: "LIVE EXPERIENCE" },
  { slug: "iseyc", number: "04", category: "INSTITUTIONAL DESIGN", title: "ISEYC", summary: "An institutional operating model built around clear roles, programmes and shared evidence.", stage: "IN DEVELOPMENT" },
  { slug: "civic-intelligence", number: "05", category: "PUBLIC INTELLIGENCE", title: "Civic Intelligence", summary: "A traceable route from community reports to public evidence and institutional response.", stage: "PUBLIC PILOTS" },
  { slug: "hubil", number: "06", category: "BUSINESS SYSTEMS", title: "Hubil FirstLine", summary: "A diagnostic-first system for understanding client needs and structuring delivery.", stage: "IMPLEMENTATION" },
  { slug: "mmb-class", number: "07", category: "EDUCATION TECHNOLOGY", title: "MMB Learning Portal", summary: "A controlled journey from registration and screening to class operations.", stage: "SCREENING READY" },
  { slug: "living-atlas", number: "08", category: "SPATIAL RESEARCH", title: "Living Atlas", summary: "A map-led research prototype for exploring place, scale and source provenance.", stage: "RESEARCH PROTOTYPE" },
  { slug: "sigma-geo", number: "09", category: "AI EVALUATION", title: "SIGMA—GEO", summary: "A proposed method for testing geographic reasoning and evidence fit in AI.", stage: "RESEARCH SCAFFOLD" },
];

function FieldGraphic() {
  return (
    <svg className="v3-field-graphic" viewBox="0 0 760 700" role="img" aria-label="Abstract geographic field lines and spatial reference grid">
      <defs>
        <linearGradient id="fieldFade" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#315BFF"/><stop offset="1" stopColor="#F05A36"/></linearGradient>
        <clipPath id="fieldClip"><circle cx="390" cy="340" r="275"/></clipPath>
      </defs>
      <g fill="none" stroke="#202629" strokeOpacity=".16" strokeWidth="1">
        {Array.from({length:13},(_,i)=><path key={`v${i}`} d={`M ${80+i*50} 35 V 665`}/>)}
        {Array.from({length:13},(_,i)=><path key={`h${i}`} d={`M 65 ${65+i*48} H 700`}/>)}
      </g>
      <g clipPath="url(#fieldClip)" fill="none" stroke="#315BFF" strokeOpacity=".8">
        {Array.from({length:13},(_,i)=><ellipse key={i} cx="390" cy="340" rx={75+i*20} ry={45+i*19} transform={`rotate(${-32+i*4} 390 340)`} strokeWidth={i===6?2.4:1.1}/>)}
        <path d="M95 470 C180 380 180 205 350 180 S570 235 700 95" stroke="#F05A36" strokeWidth="2.5"/>
        <path d="M60 540 C205 465 240 310 360 280 S560 330 720 210" stroke="#F05A36" strokeWidth="1.3"/>
      </g>
      <circle cx="390" cy="340" r="7" fill="#F05A36"/>
      <circle cx="390" cy="340" r="20" fill="none" stroke="#F05A36" strokeOpacity=".55"/>
      <path d="M390 20 V660 M55 340 H725" stroke="#202629" strokeOpacity=".45" strokeDasharray="3 7"/>
      <path d="M390 340 L625 115" stroke="url(#fieldFade)" strokeWidth="2"/>
      <g fill="#202629" fontFamily="monospace" fontSize="11" letterSpacing="1.5"><text x="84" y="94">SPATIAL SYSTEMS / 01</text><text x="500" y="615">10° 30′ N</text><text x="84" y="615">FIELD / REFERENCE</text></g>
      <g fill="#F05A36"><circle cx="625" cy="115" r="5"/><circle cx="166" cy="500" r="4"/></g>
    </svg>
  );
}

function ProjectCard({ project }) {
  const item = work.find((entry) => entry.slug === project.slug);
  return (
    <article className={`v3-project v3-project--${project.slug}`}>
      <Link href={`/work/${project.slug}`} className="v3-project-art">
        <span className="sr-only">Open {project.title} case study</span><ProjectVisual slug={project.slug} />
        <span className="v3-project-open" aria-hidden="true">↗</span>
      </Link>
      <div className="v3-project-meta"><span>{project.number} / {project.category}</span><span>{project.stage}</span></div>
      <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      {item?.links?.[0] && <span className="v3-project-role">{item.role}</span>}
    </article>
  );
}

export default function PortfolioHome() {
  return (
    <div className="portfolio-v3" id="top">
      <header className="v3-header">
        <Link className="v3-brand" href="/"><span>ZN</span><small>GEOGRAPHER / SYSTEMS ARCHITECT</small></Link>
        <nav aria-label="Main navigation"><a href="#work">Work</a><Link href="/atlas">Living Atlas</Link><a href="#about">Practice</a><a href="#contact">Contact</a></nav>
      </header>

      <main id="main">
        <section className="v3-hero" aria-labelledby="v3-title">
          <div className="v3-hero-copy">
            <p className="v3-kicker"><span>INDEPENDENT PRACTICE</span><i/> GEOGRAPHY · INSTITUTIONS · TECHNOLOGY</p>
            <h1 id="v3-title">A systems view<br/>of a <em>complex world.</em></h1>
            <p className="v3-intro">I design institutions, spatial tools and digital systems that make complex work clearer and more usable.</p>
            <div className="v3-hero-links"><a href="#work">Selected work <span>↘</span></a><Link href="/atlas">Explore the Atlas <span>↗</span></Link></div>
          </div>
          <div className="v3-hero-art"><FieldGraphic/><span className="v3-hero-art-label">FIELD STUDY / 001</span></div>
          <div className="v3-hero-bottom"><span>01 — GEOGRAPHY</span><span>02 — INSTITUTIONAL ARCHITECTURE</span><span>03 — DIGITAL SYSTEMS</span><span>04 — RESEARCH & STRATEGY</span></div>
        </section>

        <section className="v3-work" id="work" aria-labelledby="v3-work-title">
          <div className="v3-section-head"><div><p className="v3-kicker">01 / SELECTED WORK</p><h2 id="v3-work-title">Built to <em>make a difference.</em></h2></div><span className="v3-count">09 SELECTED PROJECTS</span></div>
          <div className="v3-featured-grid">{projects.slice(0,3).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head"><span>MORE SYSTEMS &amp; RESEARCH</span><span>04 — 09</span></div>
          <div className="v3-supporting-grid">{projects.slice(3).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
        </section>

        <section className="v3-atlas" aria-labelledby="v3-atlas-title">
          <div className="v3-section-head v3-section-head--light"><div><p className="v3-kicker">02 / SPATIAL INTELLIGENCE</p><h2 id="v3-atlas-title">The world, <em>in context.</em></h2></div><Link href="/atlas">Open Living Atlas <span>↗</span></Link></div>
          <AtlasExplorer compact />
        </section>

        <section className="v3-practice" id="about" aria-label="Practice areas">
          <div className="v3-practice-label"><p className="v3-kicker">03 / PRACTICE</p><span>One perspective.<br/>Multiple disciplines.</span></div>
          <div className="v3-practice-items"><span>Geography & spatial intelligence</span><span>Institutional architecture</span><span>Digital product & systems</span><span>Research, strategy & evaluation</span></div>
        </section>

        <section className="v3-contact" id="contact">
          <div><p className="v3-kicker">04 / CONTACT</p><h2>Have a complex<br/><em>problem?</em></h2></div>
          <div className="v3-contact-action"><a className="v3-email" href="mailto:mrzulqarnainnadabo@gmail.com">Let's work through it <span>↗</span></a><div className="v3-socials"><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://x.com/nain_nadabo" target="_blank" rel="noreferrer">X ↗</a></div></div>
        </section>
      </main>

      <footer className="v3-footer"><Link className="v3-brand" href="/"><span>ZN</span><small>ZULQARNAIN YUSUF NADABO</small></Link><span>GEOGRAPHER · INSTITUTIONAL SYSTEMS ARCHITECT</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
