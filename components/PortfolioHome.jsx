import Link from "next/link";
import { work } from "@/lib/portfolio-work";

function WorldMapGraphic() {
  return (
    <svg className="vh-world-map" viewBox="0 0 760 430" role="img" aria-label="Illustrative global map motif with geographic grid and connection arcs">
      <defs>
        <pattern id="vh-map-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#a9c4b5" opacity=".28" /></pattern>
      </defs>
      <g className="vh-graticule" fill="none">
        <ellipse cx="380" cy="215" rx="345" ry="170" />
        <ellipse cx="380" cy="215" rx="260" ry="170" />
        <ellipse cx="380" cy="215" rx="150" ry="170" />
        <path d="M35 215H725M58 132H702M58 298H702M380 45V385" />
        <path d="M86 82L674 348M86 348L674 82" opacity=".3" />
      </g>
      <g className="vh-land">
        <path d="M92 116l35-33 54-14 37 17 36-1 31 26-12 30-39 18-16 31-28 13-20 35-31-12-18-31-36-10-22-34z" />
        <path d="M214 239l33 8 23 40-9 44-22 42-12 44-24 12-18-39 5-47-18-34 6-42z" />
        <path d="M339 104l32-27 57-8 42 17 32-5 46 22 45 5 25 24-12 28-43 3-16 26-34 10-14 34-36-4-18-28-31-6-18-25-31 2-19-29-33-5z" />
        <path d="M394 237l43-11 35 19 22 45-12 58-32 44-32-20-10-44-25-33z" />
        <path d="M573 307l45-18 49 18 22 37-27 30-52-5-31-25z" />
        <path d="M630 91l23-13 27 16-8 23-30 4z" />
      </g>
      <g className="vh-routes" fill="none">
        <path d="M163 158Q275 27 407 133T617 187" />
        <path d="M163 158Q242 305 410 283T617 187" />
        <path d="M407 133Q496 264 617 187" />
      </g>
      <g className="vh-points">
        <circle cx="163" cy="158" r="7" /><circle cx="407" cy="133" r="7" /><circle cx="617" cy="187" r="7" /><circle cx="410" cy="283" r="6" />
      </g>
      <g className="vh-map-labels">
        <text x="119" y="139">PLACE</text><text x="421" y="111">EVIDENCE</text><text x="628" y="172">SYSTEMS</text><text x="423" y="306">PEOPLE</text>
      </g>
    </svg>
  );
}

function InstitutionVisual() {
  return (
    <div className="vh-institution" aria-label="ISEYC institutional architecture diagram">
      <div className="vh-institution-core"><span>ISEYC</span><small>Youth-led public intelligence institution</small></div>
      <div className="vh-institution-stem" />
      <div className="vh-departments">
        <span>Education</span><span>Health</span><span>Software &amp; Technology</span><span>Civic</span>
      </div>
      <div className="vh-visual-foot"><span>GOVERNANCE</span><i /> <span>DEPARTMENTS</span><i /> <span>PUBLIC INTELLIGENCE</span></div>
    </div>
  );
}

function BusinessVisual() {
  const steps = ["Presence", "Position", "Offer", "Channels", "Next step"];
  return (
    <div className="vh-business" aria-label="Five-step business diagnostic framework">
      <div className="vh-business-top"><span>HUBIL FIRSTLINE</span><span>DIAGNOSTIC FRAMEWORK</span></div>
      <div className="vh-business-steps">{steps.map((step, i) => <div key={step}><b>0{i + 1}</b><span>{step}</span></div>)}</div>
      <div className="vh-business-base"><span>BUSINESS CONTEXT</span><i /><span>HUMAN REVIEW</span><i /><span>STRUCTURED NEXT ACTION</span></div>
    </div>
  );
}

function AtlasVisual() {
  return (
    <div className="vh-atlas-visual" aria-label="Living Atlas map layers illustration">
      <div className="vh-atlas-globe"><WorldMapGraphic /></div>
      <div className="vh-atlas-layers"><span>REFERENCE MAP</span><span>SATELLITE IMAGERY</span><span>TERRAIN</span><span>PROVENANCE</span></div>
      <div className="vh-atlas-coordinates"><b>LAT / LON</b><span>PLACE · SCALE · SOURCE</span></div>
    </div>
  );
}

function SystemsVisual() {
  return (
    <div className="vh-systems-visual" aria-label="Digital system architecture illustration">
      <div className="vh-systems-source">PEOPLE &amp; INFORMATION</div>
      <div className="vh-systems-flow"><span>INTERFACE</span><i /><span>WORKFLOW</span><i /><span>DATA</span><i /><span>OPERATIONS</span></div>
      <div className="vh-systems-note">DESIGN → BUILD → TEST → IMPROVE</div>
    </div>
  );
}

function ResearchVisual() {
  const dimensions = [["SOURCE", "TRACEABLE"], ["SPACE", "CONSISTENT"], ["TIME", "COMPATIBLE"], ["CONFIDENCE", "CALIBRATED"]];
  return (
    <div className="vh-research-visual" aria-label="Proposed geographic AI evaluation dimensions">
      <div className="vh-research-axis">{dimensions.map(([name, value]) => <div key={name}><b>{name}</b><span>{value}</span><i /></div>)}</div>
      <small>SIGMA-GEO · RESEARCH SCAFFOLD · IMPLEMENTATION PENDING</small>
    </div>
  );
}

function ProjectVisual({ slug }) {
  if (slug === "iseyc") return <InstitutionVisual />;
  if (slug === "hubil") return <BusinessVisual />;
  if (slug === "living-atlas") return <AtlasVisual />;
  if (slug === "sigma-geo") return <ResearchVisual />;
  return <SystemsVisual />;
}

const featured = ["iseyc", "hubil", "living-atlas", "mmb-class", "sigma-geo"]
  .map((slug) => work.find((item) => item.slug === slug))
  .filter(Boolean);

function ProjectShowcase({ item, index }) {
  return (
    <article className={`vh-project vh-project-${index + 1}`}>
      <Link className="vh-project-visual-link" href={`/work/${item.slug}`} aria-label={`View ${item.title}`}>
        <ProjectVisual slug={item.slug} />
        <span className="vh-visual-open" aria-hidden="true">↗</span>
      </Link>
      <div className="vh-project-meta"><span>{item.number} / {item.category}</span><small>{item.status}</small></div>
      <h3><Link href={`/work/${item.slug}`}>{item.title}</Link></h3>
      <p>{item.short}</p>
      <Link className="vh-project-link" href={`/work/${item.slug}`}>Explore the work <span>↗</span></Link>
    </article>
  );
}

export default function PortfolioHome() {
  return (
    <div className="visual-home" id="top">
      <header className="vh-header">
        <a className="vh-brand" href="#top" aria-label="Zulqarnain Yusuf Nadabo home"><strong>ZN</strong><span>ZULQARNAIN YUSUF NADABO<small>GEOGRAPHER · SYSTEMS BUILDER</small></span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="/atlas">Living Atlas</a><a href="#practice">My practice</a><a href="#connect">Connect</a></nav>
        <details className="vh-mobile-menu"><summary>Menu <span>+</span></summary><div><a href="#work">Work</a><a href="/atlas">Living Atlas</a><a href="#practice">My practice</a><a href="#connect">Connect</a></div></details>
      </header>

      <main>
        <section className="vh-hero">
          <div className="vh-hero-inner">
            <div className="vh-hero-copy">
              <p className="vh-kicker">GEOGRAPHER / INSTITUTION BUILDER / PROBLEM SOLVER</p>
              <h1>I map complexity.<br /><em>I build solutions.</em></h1>
              <p className="vh-hero-line">Across places, people, institutions and technology.</p>
              <div className="vh-hero-bottom">
                <p>Strategic thinking. Practical systems. Real-world problem-solving.</p>
                <div><a className="vh-primary" href="#work">See what I build <span>↗</span></a><a className="vh-secondary" href="#connect">Work with me</a></div>
              </div>
            </div>
            <div className="vh-hero-map">
              <div className="vh-map-top"><span>THE WORLD IS CONNECTED</span><span>01 / 05</span></div>
              <WorldMapGraphic />
              <div className="vh-map-bottom"><div><b>THE LIVING ATLAS</b><span>Geography · spatial intelligence · exploration</span></div><a href="/atlas" aria-label="Explore the Living Atlas">↗</a></div>
              <small className="vh-map-disclaimer">Illustrative global motif · open the Atlas for geographic data and source details.</small>
            </div>
          </div>
          <div className="vh-hero-index"><span>GEOGRAPHY</span><i /><span>INSTITUTIONAL ARCHITECTURE</span><i /><span>BUSINESS CONSULTING</span><i /><span>DIGITAL SYSTEMS</span><i /><span>RESEARCH</span></div>
        </section>

        <section className="vh-practice" id="practice">
          <div className="vh-section-intro"><span>MY PROFESSIONAL PRACTICE</span><p>One way of thinking. Different kinds of problems.</p></div>
          <div className="vh-practice-grid">
            <div className="vh-practice-item"><b>01</b><span className="vh-practice-symbol">⌖</span><strong>Geography</strong><small>Read place. Understand space.</small></div>
            <div className="vh-practice-item"><b>02</b><span className="vh-practice-symbol">⌘</span><strong>Institution building</strong><small>Turn vision into structure.</small></div>
            <div className="vh-practice-item"><b>03</b><span className="vh-practice-symbol">↗</span><strong>Business consulting</strong><small>Find friction. Design a way forward.</small></div>
            <div className="vh-practice-item"><b>04</b><span className="vh-practice-symbol">▤</span><strong>Digital systems</strong><small>Make the solution work.</small></div>
            <div className="vh-practice-item"><b>05</b><span className="vh-practice-symbol">⌁</span><strong>Research &amp; evaluation</strong><small>Test ideas against evidence.</small></div>
          </div>
        </section>

        <section className="vh-work" id="work">
          <div className="vh-work-heading"><div><span>SELECTED WORK / EVIDENCE</span><h2>What my work<br /><em>looks like.</em></h2></div><p>Not just what I say I can do. A visual record of the systems, frameworks and research I have worked on.</p></div>
          <div className="vh-project-grid">{featured.map((item, index) => <ProjectShowcase key={item.slug} item={item} index={index} />)}</div>
          <div className="vh-more-work"><a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">More work and source code on GitHub <span>↗</span></a></div>
        </section>

        <section className="vh-method">
          <div className="vh-method-heading"><span>HOW I APPROACH A PROBLEM</span><h2>Understand it.<br /><em>Make it work.</em></h2></div>
          <div className="vh-method-track">
            <div><b>01</b><strong>Understand</strong><small>People · place · evidence</small></div>
            <i />
            <div><b>02</b><strong>Diagnose</strong><small>Needs · friction · constraints</small></div>
            <i />
            <div><b>03</b><strong>Architect</strong><small>Structure · roles · decisions</small></div>
            <i />
            <div><b>04</b><strong>Build</strong><small>Tools · workflows · products</small></div>
            <i />
            <div><b>05</b><strong>Verify</strong><small>Test · learn · improve</small></div>
          </div>
        </section>

        <section className="vh-connect" id="connect">
          <div className="vh-connect-map"><WorldMapGraphic /><span>GLOBAL BY OUTLOOK</span></div>
          <div className="vh-connect-copy"><span>OPEN TO THE WORLD</span><h2>Let's make<br /><em>useful things happen.</em></h2><p>Available for international partnerships, sponsorship, remote opportunities, research and consulting.</p><div className="vh-opportunities"><span>PARTNERSHIPS</span><span>SPONSORSHIP</span><span>REMOTE WORK</span><span>RESEARCH</span><span>CONSULTING</span></div><div className="vh-contact-links"><a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a><a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">Explore GitHub ↗</a><a href="mailto:mrzularnainnadabo@gmail.com">Send a professional enquiry ↗</a></div></div>
        </section>
      </main>

      <footer className="vh-footer"><a className="vh-brand" href="#top"><strong>ZN</strong><span>ZULQARNAIN YUSUF NADABO<small>GEOGRAPHER · SYSTEMS BUILDER</small></span></a><p>Geography. Institutions. Business. Technology. Research.</p><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
