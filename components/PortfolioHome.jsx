import Link from "next/link";
import { work } from "@/lib/portfolio-work";
import AtlasExplorer from "@/components/AtlasExplorer";

const featured = ["iseyc", "civic-intelligence", "hubil", "mmb-class", "living-atlas", "sigma-geo"]
  .map((slug) => work.find((item) => item.slug === slug))
  .filter(Boolean);

const practice = [
  {
    title: "Geography & spatial intelligence",
    description: "Understanding place, scale, spatial relationships and the evidence behind them.",
  },
  {
    title: "Institutional architecture",
    description: "Turning missions and complex responsibilities into clear structures and operating models.",
  },
  {
    title: "Digital systems",
    description: "Designing and building practical products, workflows and information systems.",
  },
  {
    title: "Research & strategy",
    description: "Framing difficult questions, testing assumptions and translating evidence into direction.",
  },
];

const plates = {
  iseyc: {
    eyebrow: "INSTITUTIONAL ARCHITECTURE",
    title: "ISEYC",
    subtitle: "A youth-led public intelligence institution",
    sequence: ["Governance", "Departments", "Programmes", "Evidence"],
  },
  "civic-intelligence": {
    eyebrow: "PUBLIC EVIDENCE SYSTEMS",
    title: "CIVIC INTELLIGENCE",
    subtitle: "Keeping community voice and public evidence distinct",
    sequence: ["Report", "Review", "Evidence", "Response"],
  },
  hubil: {
    eyebrow: "BUSINESS OPERATING SYSTEMS",
    title: "HUBIL",
    subtitle: "From business needs to structured delivery",
    sequence: ["Understand", "Diagnose", "Design", "Deliver"],
  },
  "living-atlas": {
    eyebrow: "GEOGRAPHIC EXPLORATION",
    title: "LIVING ATLAS",
    subtitle: "A working environment for exploring place",
    sequence: ["Place", "Scale", "Imagery", "Source"],
  },
  "mmb-class": {
    eyebrow: "EDUCATION OPERATIONS",
    title: "MMB",
    subtitle: "Admissions and learning operations",
    sequence: ["Register", "Review", "Admit", "Teach"],
  },
  "sigma-geo": {
    eyebrow: "RESEARCH & EVALUATION",
    title: "SIGMA—GEO",
    subtitle: "Testing the reliability of geographical AI",
    sequence: ["Source", "Spatial fit", "Time", "Confidence"],
  },
};

function ProjectPlate({ slug }) {
  const plate = plates[slug] || plates["living-atlas"];
  return (
    <div className={`project-plate project-plate--${slug}`} aria-hidden="true">
      <div className="project-plate__top">
        <span>{plate.eyebrow}</span>
        <span>ZN / {slug.toUpperCase()}</span>
      </div>
      <div className="project-plate__main">
        <div className="project-plate__title">{plate.title}</div>
        <p>{plate.subtitle}</p>
      </div>
      <div className="project-plate__sequence">
        {plate.sequence.map((step, index) => (
          <span key={step}><small>0{index + 1}</small>{step}</span>
        ))}
      </div>
      <div className="project-plate__index">SELECTED WORK <i /> {String(featured.findIndex((item) => item.slug === slug) + 1).padStart(2, "0")}</div>
    </div>
  );
}

function ProjectCard({ item }) {
  return (
    <article className="portfolio-project">
      <Link className="portfolio-project__visual" href={`/work/${item.slug}`} aria-label={`Read the ${item.title} case study`}>
        <ProjectPlate slug={item.slug} />
      </Link>
      <div className="portfolio-project__meta">
        <span>{item.category}</span>
        <span>{item.status}</span>
      </div>
      <h3><Link href={`/work/${item.slug}`}>{item.title}</Link></h3>
      <p>{item.short}</p>
      <Link className="portfolio-project__link" href={`/work/${item.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
    </article>
  );
}

export default function PortfolioHome() {
  return (
    <div className="portfolio-v2" id="top">
      <header className="portfolio-v2__header">
        <a className="portfolio-v2__identity" href="#top" aria-label="Zulqarnain Yusuf Nadabo — home">
          <span className="portfolio-v2__monogram">ZN</span>
          <span className="portfolio-v2__name">Zulqarnain Yusuf Nadabo<small>Geographer · Institutional Systems Architect</small></span>
        </a>
        <nav className="portfolio-v2__nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <Link href="/atlas">Living Atlas</Link>
          <a href="#practice">Practice</a>
          <a href="#contact">Contact</a>
        </nav>
        <details className="portfolio-v2__menu">
          <summary>Menu <span aria-hidden="true">+</span></summary>
          <div>
            <a href="#work">Selected work</a>
            <Link href="/atlas">Living Atlas</Link>
            <a href="#practice">Practice</a>
            <a href="#contact">Contact</a>
          </div>
        </details>
      </header>

      <main id="main">
        <section className="portfolio-v2__hero" aria-labelledby="portfolio-heading">
          <div className="portfolio-v2__hero-copy">
            <p className="portfolio-v2__eyebrow">Geography / Institutions / Technology</p>
            <h1 id="portfolio-heading">I work where place, institutions and technology <em>meet.</em></h1>
            <p className="portfolio-v2__intro">I use geographical thinking, institutional design and digital engineering to turn complex challenges into systems people can understand and use.</p>
            <div className="portfolio-v2__actions">
              <a className="portfolio-v2__button" href="#work">Explore selected work <span aria-hidden="true">↗</span></a>
              <Link className="portfolio-v2__text-link" href="/atlas">Explore the Living Atlas</Link>
            </div>
            <div className="portfolio-v2__availability">
              <span aria-hidden="true" />
              Open to thoughtful research, systems design and international collaboration
            </div>
          </div>
          <div className="portfolio-v2__atlas">
            <div className="portfolio-v2__atlas-heading">
              <span>Living Atlas</span>
              <Link href="/atlas">Open the full explorer ↗</Link>
            </div>
            <AtlasExplorer compact />
            <p className="portfolio-v2__atlas-caption">A working geographic interface — not a decorative map.</p>
          </div>
        </section>

        <section className="portfolio-v2__practice" id="practice" aria-labelledby="practice-heading">
          <div className="portfolio-v2__section-heading">
            <div>
              <p className="portfolio-v2__eyebrow">Areas of practice</p>
              <h2 id="practice-heading">Different disciplines.<br /><em>One systems perspective.</em></h2>
            </div>
            <p>My work connects spatial understanding, institutional thinking and technology. The method changes with the problem; the discipline stays the same.</p>
          </div>
          <div className="portfolio-v2__practice-list">
            {practice.map((item, index) => (
              <article key={item.title}>
                <span className="portfolio-v2__practice-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-v2__work" id="work" aria-labelledby="work-heading">
          <div className="portfolio-v2__section-heading">
            <div>
              <p className="portfolio-v2__eyebrow">Selected work</p>
              <h2 id="work-heading">Ideas made <em>tangible.</em></h2>
            </div>
            <p>Selected systems, institutional frameworks and research work. Each case study identifies my contribution and makes its current stage and limitations clear.</p>
          </div>
          <div className="portfolio-v2__projects">
            {featured.map((item) => <ProjectCard key={item.slug} item={item} />)}
          </div>
          <div className="portfolio-v2__all-work">
            <a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">Browse repositories on GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="portfolio-v2__method" aria-labelledby="method-heading">
          <div>
            <p className="portfolio-v2__eyebrow">Working method</p>
            <h2 id="method-heading">Clarity before complexity.</h2>
          </div>
          <div className="portfolio-v2__method-steps">
            <div><span>01</span><strong>Understand</strong><small>People, place and context</small></div>
            <div><span>02</span><strong>Diagnose</strong><small>Evidence, needs and constraints</small></div>
            <div><span>03</span><strong>Architect</strong><small>Structure, roles and decisions</small></div>
            <div><span>04</span><strong>Build</strong><small>Tools, workflows and products</small></div>
            <div><span>05</span><strong>Verify</strong><small>Test, learn and improve</small></div>
          </div>
        </section>

        <section className="portfolio-v2__contact" id="contact" aria-labelledby="contact-heading">
          <div>
            <p className="portfolio-v2__eyebrow">Start a conversation</p>
            <h2 id="contact-heading">Have a complex problem worth <em>working through?</em></h2>
          </div>
          <div className="portfolio-v2__contact-copy">
            <p>I welcome serious conversations about institutional development, spatial intelligence, research, digital systems and business problem-solving.</p>
            <a className="portfolio-v2__button" href="mailto:mrzulqarnainnadabo@gmail.com">Send a professional enquiry <span aria-hidden="true">↗</span></a>
            <div className="portfolio-v2__socials">
              <a href="https://www.linkedin.com/in/amb-zulqarnain-yusuf-9b04b0124/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/mrzulqarnainnadabo" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://x.com/nain_nadabo" target="_blank" rel="noreferrer">X ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-v2__footer">
        <a className="portfolio-v2__identity" href="#top">
          <span className="portfolio-v2__monogram">ZN</span>
          <span className="portfolio-v2__name">Zulqarnain Yusuf Nadabo<small>Geographer · Institutional Systems Architect</small></span>
        </a>
        <p>Geography, institutions and technology.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
