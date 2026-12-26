import Link from "next/link";
import { work } from "@/lib/portfolio-work";
import AtlasExplorer from "@/components/AtlasExplorer";
import ProjectVisual from "@/components/ProjectVisual";

const projects = [
  { slug: "iseyc", number: "01", category: "INSTITUTIONAL ARCHITECTURE", title: "ISEYC — designing an institution that works", summary: "Governance, departments, programmes, people and evidence brought into one coherent operating model.", stage: "INSTITUTIONAL SYSTEM · IN DEVELOPMENT" },
  { slug: "civic-intelligence", number: "02", category: "PUBLIC SYSTEMS & ACCOUNTABILITY", title: "Civic Intelligence", summary: "A public-interest evidence system connecting community voice, source review, geographic context and accountable response.", stage: "CONNECTED PUBLIC PILOTS" },
  { slug: "hubil", number: "03", category: "BUSINESS & OPERATING SYSTEMS", title: "Hubil FirstLine", summary: "A diagnostic-to-delivery architecture for translating complex business needs into structured, human-reviewed work.", stage: "IMPLEMENTATION · RELEASE CHECKS OPEN" },
  { slug: "cng-transition", number: "04", category: "RESEARCH, POLICY & SUSTAINABILITY", title: "The CNG transition question", summary: "A Kaduna transport study examining how affordability, infrastructure, technology, environmental claims and policy interact.", stage: "ACADEMIC RESEARCH · DATA REVIEW DISCLOSED" },
  { slug: "mmb-class", number: "05", category: "ORGANISATIONAL DESIGN & EDTECH", title: "MMB Learning Portal", summary: "A controlled operating journey from registration and screening to admission, learning and cohort administration.", stage: "PORTAL DEVELOPMENT" },
  { slug: "sigma-geo", number: "06", category: "RESEARCH SYSTEMS & GEOAI", title: "SIGMA-GEO", summary: "A synthetic evaluation prototype for testing whether AI systems respect geographic evidence, uncertainty and context.", stage: "12 SYNTHETIC CASES · TESTED" },
  { slug: "living-atlas", number: "07", category: "SPATIAL RESEARCH INTERFACE", title: "The Living Atlas", summary: "An interactive research interface making place, source, date, geographic coverage and limitations visible.", stage: "WORKING RESEARCH PROTOTYPE" },
  { slug: "geospatial-workflows", number: "08", category: "GIS / SPATIAL DATA", title: "GIS workflow capability", summary: "A transparent record of GIS and cartographic methods, with original project artefacts still to be added.", stage: "SKILLS PROFILE · ARTIFACTS TO ADD" },
  { slug: "from-girlhood-to-greatness", number: "09", category: "DIGITAL EXPERIENCE", title: "From Girlhood to Greatness", summary: "A guided reflection experience connecting an event to participant learning and follow-up.", stage: "LIVE EXPERIENCE" },
  { slug: "blush", number: "10", category: "DIGITAL COMMERCE", title: "Blush by Lamims", summary: "An editorial storefront built around campaign storytelling and collection discovery.", stage: "CAMPAIGN PREVIEW" },
  { slug: "summit", number: "11", category: "DIGITAL COMMERCE", title: "The Summit Collections", summary: "A premium modest-fashion storefront shaped around product presentation and mobile browsing.", stage: "FOUNDER REVIEW PREVIEW" },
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
        <Link className="v3-brand" href="/"><span>ZN</span><small>INSTITUTIONAL ARCHITECTURE / RESEARCH / SYSTEMS</small></Link>
        <nav aria-label="Main navigation"><a href="#work">Work</a><Link href="/atlas">Living Atlas</Link><a href="#about">Practice</a><a href="#contact">Contact</a></nav>
      </header>

      <main id="main">
        <section className="v3-hero" aria-labelledby="v3-title">
          <div className="v3-hero-copy">
            <p className="v3-kicker"><span>INSTITUTIONAL ARCHITECTURE</span><i/> RESEARCH · STRATEGY · DIGITAL SYSTEMS</p>
            <h1 id="v3-title">Complex ideas.<br/><em>Working systems.</em></h1>
            <p className="v3-intro">I design institutions, operating models and digital systems—and use research, strategy and evidence to make complex work understandable, coordinated and actionable.</p>
            <div className="v3-hero-links"><a href="#work">Explore selected work <span>↘</span></a><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">Professional profile <span>↗</span></a></div>
            <p className="v3-hero-credential">INSTITUTIONAL DESIGN <i/> RESEARCH &amp; STRATEGY <i/> DIGITAL SYSTEMS</p>
          </div>
          <div className="v3-hero-art"><FieldGraphic/><span className="v3-hero-art-label">FIELD STUDY / 001</span></div>
          <div className="v3-hero-bottom"><span>01 — GOVERNANCE &amp; STRUCTURE</span><span>02 — RESEARCH &amp; STRATEGY</span><span>03 — OPERATIONS &amp; DELIVERY</span><span>04 — DATA &amp; DIGITAL SYSTEMS</span></div>
        </section>

        <section className="v3-work" id="work" aria-labelledby="v3-work-title">
          <div className="v3-section-head"><div><p className="v3-kicker">01 / SELECTED SYSTEMS &amp; RESEARCH</p><h2 id="v3-work-title">From complexity to <em>clarity.</em></h2></div><span className="v3-count">10 SELECTED WORKS</span></div>
          <div className="v3-featured-grid">{projects.slice(0,4).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head"><span>RESEARCH &amp; SPATIAL INTELLIGENCE</span><span>05 — 08</span></div>
          <div className="v3-supporting-grid">{projects.slice(4,8).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head v3-supporting-head--digital"><span>SELECTED DIGITAL EXPERIENCE WORK</span><span>09 — 11</span></div>
          <div className="v3-digital-grid">{projects.slice(8).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
        </section>

        <section className="v3-atlas" aria-labelledby="v3-atlas-title">
          <div className="v3-section-head v3-section-head--light"><div><p className="v3-kicker">02 / RESEARCH &amp; INTELLIGENCE</p><h2 id="v3-atlas-title">Evidence, <em>in context.</em></h2></div><Link href="/atlas">Open Living Atlas <span>↗</span></Link></div>
          <AtlasExplorer compact />
        </section>

        <section className="v3-practice" id="about" aria-label="Practice areas">
          <div className="v3-practice-label"><p className="v3-kicker">03 / HOW I WORK</p><span>Architecture before<br/>the interface.</span><p className="v3-practice-note">I begin with the institution or problem: its mandate, people, decisions, constraints and evidence. Then I design the structure, operating logic and digital tools that help it work.</p></div>
          <div className="v3-practice-items"><span>Institutional architecture &amp; governance</span><span>Research, strategy &amp; policy analysis</span><span>Operating models &amp; programme design</span><span>Digital systems, data &amp; AI workflows</span></div>
          <div className="v3-skills-panel"><div><small>DESIGN METHODS</small><p>Institutional mapping · Governance design · Service journeys · Operating models · Evidence workflows</p></div><div><small>PROFESSIONAL APPLICATION</small><p>Institutional strategy · Programme design · Research &amp; policy · Digital transformation · Data and intelligence systems</p></div><div><small>WORKING PRINCIPLE</small><p>Make the mandate visible. Make responsibilities clear. Make evidence traceable. Make progress inspectable.</p></div></div>
        </section>

        <section className="v3-contact" id="contact">
          <div><p className="v3-kicker">04 / CONTACT</p><h2>Have a complex<br/><em>problem?</em></h2></div>
          <div className="v3-contact-action"><a className="v3-email" href="mailto:mrzulqarnainnadabo@gmail.com">Let's work through it <span>↗</span></a><div className="v3-socials"><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://x.com/nain_nadabo" target="_blank" rel="noreferrer">X ↗</a></div></div>
        </section>
      </main>

      <footer className="v3-footer"><Link className="v3-brand" href="/"><span>ZN</span><small>ZULQARNAIN YUSUF NADABO</small></Link><span>INSTITUTIONAL ARCHITECTURE · RESEARCH · DIGITAL SYSTEMS</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
