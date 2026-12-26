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
    <svg className="v3-field-graphic" viewBox="0 0 760 700" role="img" aria-label="Institutional architecture diagram linking mandate, governance, programmes, operations, evidence and outcomes">
      <defs><linearGradient id="archFade" x1="0" x2="1"><stop offset="0" stopColor="#315BFF"/><stop offset="1" stopColor="#F05A36"/></linearGradient></defs>
      <rect x="42" y="42" width="676" height="616" fill="#e7e5dc" stroke="#c7c8be"/>
      <g stroke="#202629" strokeOpacity=".12">{Array.from({length:11},(_,i)=><path key={i} d={`M${80+i*60} 42V658`}/>)}{Array.from({length:10},(_,i)=><path key={i} d={`M42 ${90+i*58}H718`}/>)}</g>
      <rect x="235" y="82" width="290" height="68" fill="#202629"/>
      <text x="380" y="111" fill="#F2F0E8" fontSize="12" textAnchor="middle" fontFamily="monospace" letterSpacing="2">MANDATE / PURPOSE</text>
      <text x="380" y="132" fill="#F2F0E8" fontSize="10" textAnchor="middle" fontFamily="monospace">WHY THE INSTITUTION EXISTS</text>
      <path d="M380 150V195" stroke="#F05A36" strokeWidth="2"/>
      <rect x="165" y="195" width="430" height="82" fill="#315BFF"/>
      <text x="380" y="226" fill="white" fontSize="13" textAnchor="middle" fontFamily="monospace" letterSpacing="2">GOVERNANCE &amp; STRATEGY</text>
      <text x="380" y="249" fill="#E6EBFF" fontSize="10" textAnchor="middle" fontFamily="monospace">AUTHORITY · PRIORITIES · ACCOUNTABILITY</text>
      <path d="M380 277V318M155 318H605M155 318V350M380 318V350M605 318V350" fill="none" stroke="url(#archFade)" strokeWidth="2"/>
      {[[75,"PROGRAMMES"],[300,"OPERATIONS"],[525,"PARTNERSHIPS"]].map(([x,label])=><g key={label}><rect x={x} y="350" width="160" height="95" fill="#F2F0E8" stroke="#aeb5ae"/><text x={x+80} y="387" fill="#202629" fontSize="11" textAnchor="middle" fontFamily="monospace">{label}</text><path d={`M${x+25} 407H${x+135}`} stroke="#F05A36" strokeWidth="2"/><text x={x+80} y="428" fill="#69736d" fontSize="9" textAnchor="middle" fontFamily="monospace">PEOPLE · PROCESS</text></g>)}
      <path d="M155 445V493H605V445M380 445V493V525" fill="none" stroke="#315BFF" strokeWidth="1.8"/>
      <rect x="165" y="525" width="430" height="78" fill="#F05A36"/>
      <text x="380" y="556" fill="white" fontSize="13" textAnchor="middle" fontFamily="monospace" letterSpacing="2">EVIDENCE → LEARNING → OUTCOMES</text>
      <text x="380" y="580" fill="#FFF0E9" fontSize="10" textAnchor="middle" fontFamily="monospace">MEASURE · REVIEW · IMPROVE</text>
      <g fill="#202629" fontFamily="monospace" fontSize="10" letterSpacing="1.2"><text x="62" y="30">INSTITUTIONAL SYSTEM / 001</text><text x="535" y="640">DESIGN LOGIC</text></g>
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
