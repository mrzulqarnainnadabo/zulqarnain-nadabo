import Link from "next/link";
import { work } from "@/lib/portfolio-work";
import AtlasExplorer from "@/components/AtlasExplorer";
import ProjectVisual from "@/components/ProjectVisual";
import MotionReveal from "@/components/MotionReveal";

const projects = [
  { slug: "iseyc", number: "01", category: "INSTITUTIONAL ARCHITECTURE", title: "ISEYC — designing an institution that works", summary: "Governance, departments, programmes, people and evidence brought into one coherent operating model.", stage: "INSTITUTIONAL SYSTEM · IN DEVELOPMENT" },
  { slug: "civic-intelligence", number: "02", category: "EVIDENCE & CIVIC INTELLIGENCE", title: "NDEO — Nigeria Development & Evidence Observatory", summary: "ISEYC's shared evidence foundation, connecting community records, public datasets, geography and accountable insight.", stage: "EARLY-STAGE NATIONAL PILOT" },
  { slug: "hubil", number: "03", category: "BUSINESS & OPERATING SYSTEMS", title: "Hubil FirstLine", summary: "A diagnostic-to-delivery architecture that turns business needs into structured, human-reviewed work.", stage: "IMPLEMENTATION · RELEASE CHECKS OPEN" },
  { slug: "cng-transition", number: "04", category: "NATIONAL RESEARCH & SUSTAINABILITY", title: "Nigeria's CNG transition", summary: "A national spatial study of infrastructure, mobility, access and sustainability, grounded in a Kaduna regional case.", stage: "RESEARCH · EVIDENCE AUDIT UNDERWAY" },
  { slug: "sigma-geo", number: "05", category: "SPATIAL INTELLIGENCE & EVALUATION", title: "SIGMA-GEO", summary: "A synthetic benchmark prototype testing whether AI systems recognise defects in geographical evidence.", stage: "12 SYNTHETIC CASES · PROTOTYPE" },
  { slug: "living-atlas", number: "06", category: "SPATIAL RESEARCH INTERFACE", title: "The Living Atlas", summary: "An interactive map for exploring place, geographic context and the limits of spatial data.", stage: "WORKING RESEARCH PROTOTYPE" },
  { slug: "geospatial-workflows", number: "07", category: "GEOGRAPHY & GIS", title: "Applied GIS methods", summary: "Georeferencing, digitising, spatial data preparation and cartographic workflows; original project artefacts are still being assembled.", stage: "METHODS PROFILE · PORTFOLIO EVIDENCE IN PROGRESS" },
];

function FieldGraphic() {
  const stages = [["PURPOSE","Why it exists","#202629"],["GOVERNANCE","Who decides","#315BFF"],["DELIVERY","Who does what","#F05A36"],["EVIDENCE","What changes","#202629"]];
  return <svg className="v3-field-graphic" viewBox="0 0 760 360" role="img" aria-label="Four connected parts of institutional design: purpose, governance, delivery and evidence">
    <defs><linearGradient id="fieldLine" x1="0" x2="1"><stop offset="0" stopColor="#315BFF"/><stop offset="1" stopColor="#F05A36"/></linearGradient></defs>
    <rect width="760" height="360" fill="#e7e5dc"/>
    <g stroke="#202629" strokeOpacity=".09">{Array.from({length:13},(_,i)=><path key={i} d={`M${i*64} 0V360`}/>)}{Array.from({length:7},(_,i)=><path key={i} d={`M0 ${i*60}H760`}/>)}</g>
    <text x="28" y="34" fill="#59625f" fontSize="11" fontFamily="monospace" letterSpacing="2">A SYSTEM, MADE LEGIBLE</text>
    <path className="v3-flow-line" d="M105 166H654" stroke="url(#fieldLine)" strokeWidth="3" fill="none"/>
    {stages.map(([title,note,color],i)=>{const x=28+i*183;return <g key={title}><rect x={x} y="94" width="155" height="144" rx="3" fill={color}/><circle cx={x+22} cy="118" r="5" fill="#fff" opacity=".85"/><text x={x+18} y="163" fill="#fff" fontSize="13" fontFamily="monospace" letterSpacing="1">{title}</text><text x={x+18} y="190" fill="#fff" opacity=".82" fontSize="11">{note}</text><text x={x+18} y="218" fill="#fff" opacity=".72" fontSize="9" fontFamily="monospace">{["INTENT","ACCOUNTABILITY","ACTION","LEARNING"][i]}</text></g>})}
    <g className="v3-flow-pulse">{[105,288,471,654].map((x)=><circle key={x} cx={x} cy="166" r="7" fill="#fff" stroke="#F05A36" strokeWidth="3"/>)}</g>
    <text x="28" y="291" fill="#59625f" fontSize="10" fontFamily="monospace" letterSpacing="1.2">DESIGN THE LOGIC BEFORE THE INTERFACE</text>
    <text x="732" y="331" fill="#59625f" fontSize="9" textAnchor="end" fontFamily="monospace">INSTITUTIONAL ARCHITECTURE / 001</text>
  </svg>;
}
function ProjectCard({ project }) {
  const item = work.find((entry) => entry.slug === project.slug);
  return (
    <MotionReveal className={`v3-project-reveal v3-project--${project.slug}`} delay={Number(project.number) * 65}><article className={`v3-project v3-project--${project.slug}`}>
      <Link href={`/work/${project.slug}`} className="v3-project-art">
        <span className="sr-only">Open {project.title} case study</span><ProjectVisual slug={project.slug} />
        <span className="v3-project-open" aria-hidden="true">↗</span>
      </Link>
      <div className="v3-project-meta"><span>{project.number} / {project.category}</span><span>{project.stage}</span></div>
      <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      {item?.links?.[0] && <span className="v3-project-role">{item.role}</span>}
    </article></MotionReveal>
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
            <p className="v3-kicker"><span>INSTITUTIONAL ARCHITECTURE</span><i/> FROM PURPOSE TO DELIVERY</p>
            <h1 id="v3-title">Make complex work<br/><em>make sense.</em></h1>
            <p className="v3-intro">I help institutions turn their purpose into clear governance, coordinated programmes, usable evidence and digital tools.</p><p className="v3-hero-proof">National President, ISEYC <i/> Managing Director, Hubil Group</p>
            <div className="v3-hero-links"><a href="#work">Explore selected work <span>↘</span></a><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">Professional profile <span>↗</span></a></div>
            <p className="v3-hero-credential">INSTITUTIONAL DESIGN <i/> RESEARCH &amp; STRATEGY <i/> DIGITAL SYSTEMS</p>
          </div>
          <div className="v3-hero-art"><FieldGraphic/><span className="v3-hero-art-label">FIELD STUDY / 001</span></div>
          <div className="v3-hero-bottom"><span>01 — GOVERNANCE &amp; STRUCTURE</span><span>02 — RESEARCH &amp; STRATEGY</span><span>03 — OPERATIONS &amp; DELIVERY</span><span>04 — DATA &amp; DIGITAL SYSTEMS</span></div>
        </section>

        <section className="v3-work" id="work" aria-labelledby="v3-work-title">
          <div className="v3-section-head"><div><p className="v3-kicker">01 / SELECTED SYSTEMS &amp; RESEARCH</p><h2 id="v3-work-title">Work you can <em>understand.</em></h2><p className="v3-section-intro">Explore the challenge, the system I designed and the evidence behind each project.</p></div><span className="v3-count">07 SELECTED WORKS</span></div>
          <div className="v3-featured-grid">{projects.slice(0,4).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <div className="v3-supporting-head"><span>RESEARCH &amp; SPATIAL INTELLIGENCE</span><span>05 — 07</span></div>
          <div className="v3-supporting-grid">{projects.slice(4,7).map((project)=><ProjectCard key={project.slug} project={project}/>)}</div>
          <details className="v3-archive-disclosure">
            <summary>Additional project records <span>＋</span></summary>
            <div className="v3-archive-links">
              {work.filter((item) => !projects.some((project) => project.slug === item.slug) && item.slug !== "living-atlas").map((item) => (
                <Link href={`/work/${item.slug}`} key={item.slug}>
                  <span>{item.category}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </details>

        </section>

        <section className="v3-atlas" aria-labelledby="v3-atlas-title">
          <div className="v3-section-head v3-section-head--light"><div><p className="v3-kicker">02 / RESEARCH &amp; INTELLIGENCE</p><h2 id="v3-atlas-title">Evidence, <em>in context.</em></h2></div><Link href="/atlas">Open Living Atlas <span>↗</span></Link></div>
          <AtlasExplorer compact />
        </section>

        <section className="v3-practice" id="about" aria-label="Practice areas">
          <div className="v3-practice-label"><p className="v3-kicker">03 / HOW I WORK</p><span>Architecture before<br/>the interface.</span><p className="v3-practice-note">Zulqarnain Yusuf Nadabo is an institutional architect and geographer, serving as National President of ISEYC and Managing Director of Hubil Group. His work connects governance, research and strategy, spatial evidence and digital systems to practical institutional design.</p></div>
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
