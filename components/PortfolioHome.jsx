import Link from "next/link";
import { work } from "@/lib/portfolio-work";
import AtlasExplorer from "@/components/AtlasExplorer";
import ProjectVisual from "@/components/ProjectVisual";

const projects = [
  { slug: "geospatial-workflows", number: "01", category: "GIS / SPATIAL DATA", title: "Preparing spatial data for analysis", summary: "A transparent capability profile covering georeferencing, digitising, contour workflows, GPS and vector-data preparation.", stage: "SKILLS PROFILE · ARTIFACTS TO ADD" },
  { slug: "living-atlas", number: "02", category: "SPATIAL INTELLIGENCE", title: "The Living Atlas", summary: "An interactive geographic research interface that makes place, map sources, dates and limitations visible.", stage: "WORKING RESEARCH PROTOTYPE" },
  { slug: "sigma-geo", number: "03", category: "GEOAI / EVIDENCE EVALUATION", title: "SIGMA-GEO", summary: "A reproducible synthetic benchmark prototype for testing whether AI systems recognise geographic evidence defects.", stage: "12 SYNTHETIC CASES · TESTED" },
  { slug: "civic-intelligence", number: "04", category: "PUBLIC-INTEREST INTELLIGENCE", title: "Civic Intelligence", summary: "A traceable workflow connecting community reports, public sources, geographic context and human-reviewed publication.", stage: "CONNECTED PUBLIC PILOTS" },
  { slug: "iseyc", number: "05", category: "INSTITUTIONAL ARCHITECTURE", title: "ISEYC", summary: "An institutional operating model connecting departments, programmes, responsibilities and shared evidence.", stage: "IN DEVELOPMENT" },
  { slug: "hubil", number: "06", category: "BUSINESS SYSTEMS", title: "Hubil FirstLine", summary: "A diagnostic-first workflow for turning business needs into structured, human-reviewed delivery.", stage: "IMPLEMENTATION · RELEASE CHECKS OPEN" },
  { slug: "mmb-class", number: "07", category: "EDUCATION TECHNOLOGY", title: "MMB Learning Portal", summary: "A controlled journey from registration and screening to class operations.", stage: "PORTAL DEVELOPMENT" },
  { slug: "from-girlhood-to-greatness", number: "08", category: "DIGITAL EXPERIENCE", title: "From Girlhood to Greatness", summary: "A guided reflection experience connecting an event to participant learning and follow-up.", stage: "LIVE EXPERIENCE" },
  { slug: "blush", number: "09", category: "DIGITAL COMMERCE", title: "Blush by Lamims", summary: "An editorial storefront built around campaign storytelling and collection discovery.", stage: "CAMPAIGN PREVIEW" },
  { slug: "summit", number: "10", category: "DIGITAL COMMERCE", title: "The Summit Collections", summary: "A premium modest-fashion storefront shaped around product presentation and mobile browsing.", stage: "FOUNDER REVIEW PREVIEW" },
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
        <Link className="v3-brand" href="/"><span>ZN</span><small>GEOGRAPHY / GIS / SUSTAINABILITY</small></Link>
        <nav aria-label="Main navigation"><a href="#work">Work</a><Link href="/atlas">Living Atlas</Link><a href="#about">Practice</a><a href="#contact">Contact</a></nav>
      </header>

      <main id="main">
        <section className="v3-hero" aria-labelledby="v3-title">
          <div className="v3-hero-copy">
            <p className="v3-kicker"><span>GEOGRAPHY &amp; SUSTAINABILITY</span><i/> GIS · SPATIAL INTELLIGENCE · RESEARCH</p>
            <h1 id="v3-title">Geographic evidence.<br/><em>Better decisions.</em></h1>
            <p className="v3-intro">I work across geography, GIS and sustainability to make spatial information more reliable, interpretable and useful for research, planning and public-interest decisions.</p>
            <div className="v3-hero-links"><a href="#work">Explore spatial work <span>↘</span></a><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">Professional profile <span>↗</span></a></div>
            <p className="v3-hero-credential">GEOGRAPHY &amp; SUSTAINABILITY STUDIES <i/> GIS &amp; CARTOGRAPHY <i/> SPATIAL RESEARCH</p>
          </div>
          <div className="v3-hero-art"><FieldGraphic/><span className="v3-hero-art-label">FIELD STUDY / 001</span></div>
          <div className="v3-hero-bottom"><span>01 — GEOGRAPHIC ANALYSIS</span><span>02 — GIS &amp; CARTOGRAPHY</span><span>03 — SUSTAINABILITY</span><span>04 — EVIDENCE &amp; RESEARCH</span></div>
        </section>

        <section className="v3-work" id="work" aria-labelledby="v3-work-title">
          <div className="v3-section-head"><div><p className="v3-kicker">01 / SPATIAL WORK &amp; RESEARCH</p><h2 id="v3-work-title">Place, data &amp; <em>evidence.</em></h2></div><span className="v3-count">10 SELECTED WORKS</span></div>
          <div className="v3-featured-grid">{projects.slice(0,3).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head"><span>INSTITUTIONAL &amp; DIGITAL SYSTEMS</span><span>04 — 07</span></div>
          <div className="v3-supporting-grid">{projects.slice(3,7).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head v3-supporting-head--digital"><span>DIGITAL PRODUCT &amp; CLIENT EXPERIENCE WORK</span><span>08 — 10</span></div>
          <div className="v3-digital-grid">{projects.slice(7).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
        </section>

        <section className="v3-atlas" aria-labelledby="v3-atlas-title">
          <div className="v3-section-head v3-section-head--light"><div><p className="v3-kicker">02 / SPATIAL INTELLIGENCE</p><h2 id="v3-atlas-title">The world, <em>in context.</em></h2></div><Link href="/atlas">Open Living Atlas <span>↗</span></Link></div>
          <AtlasExplorer compact />
        </section>

        <section className="v3-practice" id="about" aria-label="Practice areas">
          <div className="v3-practice-label"><p className="v3-kicker">03 / PROFESSIONAL PRACTICE</p><span>From spatial data<br/>to useful decisions.</span><p className="v3-practice-note">My work connects geographic methods, sustainability questions and evidence-led systems. I am building toward analyst and research roles where these disciplines meet.</p></div>
          <div className="v3-practice-items"><span>GIS &amp; spatial data preparation</span><span>Geography &amp; sustainability research</span><span>Spatial evidence &amp; quality control</span><span>Research, monitoring &amp; evaluation</span></div>
          <div className="v3-skills-panel"><div><small>GIS METHODS &amp; TOOLS</small><p>ArcGIS · Georeferencing · Digitising · Contours · GPS · AutoCAD · Shapefiles</p></div><div><small>PROFESSIONAL ROLE TARGETS</small><p>GIS Analyst · Geospatial Data Analyst · Sustainability / ESG Research Analyst · Research &amp; M&amp;E Analyst</p></div><div><small>WORKING PRINCIPLE</small><p>Every map and analysis should state its source, date, scale, coordinate reference and limitations.</p></div></div>
        </section>

        <section className="v3-contact" id="contact">
          <div><p className="v3-kicker">04 / CONTACT</p><h2>Have a complex<br/><em>problem?</em></h2></div>
          <div className="v3-contact-action"><a className="v3-email" href="mailto:mrzulqarnainnadabo@gmail.com">Let's work through it <span>↗</span></a><div className="v3-socials"><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://x.com/nain_nadabo" target="_blank" rel="noreferrer">X ↗</a></div></div>
        </section>
      </main>

      <footer className="v3-footer"><Link className="v3-brand" href="/"><span>ZN</span><small>ZULQARNAIN YUSUF NADABO</small></Link><span>GEOGRAPHY · GIS · SUSTAINABILITY · SPATIAL RESEARCH</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
