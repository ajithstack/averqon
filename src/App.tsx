import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Compass,
  Cpu,
  Factory,
  Gauge,
  Globe2,
  Layers,
  Menu,
  Network,
  Orbit,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const coreBusinesses = [
  {
    number: "01",
    id: "digital",
    icon: Layers,
    name: "Averqon Digital Technologies",
    badge: "B2B & B2C Divisions",
    mission:
      "Bring useful digital products to organisations and individuals through separate B2B and B2C operating divisions.",
    pillars: [
      {
        label: "B2B / Enterprise Software",
        items: [
          "Industrial & manufacturing operations",
          "ERP, workflow & business automation",
          "Supply-chain, asset & energy platforms",
          "Enterprise API & system integration",
        ],
      },
      {
        label: "B2C / Consumer Software",
        items: [
          "Consumer & productivity applications",
          "E-commerce & online marketplaces",
          "Social & communication platforms",
          "Education, career & lifestyle apps",
        ],
      },
    ],
    futureCompanies: [
      "Averqon Enterprise Software",
      "Averqon Consumer Applications",
      "Averqon Commerce & Marketplace",
      "Averqon Business Automation",
    ],
  },
  {
    number: "02",
    id: "advanced",
    icon: BrainCircuit,
    name: "Averqon Advanced Technologies",
    badge: "AI • Embedded • Robotics",
    mission:
      "Develop intelligent software and physical technologies connecting data, devices and machines.",
    pillars: [
      {
        label: "Artificial Intelligence",
        items: [
          "Machine learning & AI agents",
          "Computer vision & inspection",
          "Predictive & decision intelligence",
        ],
      },
      {
        label: "Embedded & Robotics",
        items: [
          "Firmware, IoT sensors & edge compute",
          "Industrial & service robotics",
          "Warehouse & autonomous systems",
        ],
      },
    ],
    futureCompanies: [
      "Averqon AI",
      "Averqon Embedded Systems",
      "Averqon Robotics",
      "Averqon Autonomous Systems",
    ],
  },
  {
    number: "03",
    id: "security",
    icon: ShieldCheck,
    name: "Averqon Security",
    badge: "Cyber • Human • Physical",
    mission:
      "Protect people, organisations, infrastructure and digital systems with privacy-by-design principles.",
    pillars: [
      {
        label: "Cybersecurity",
        items: [
          "Application, cloud & network security",
          "Identity & access management",
          "Threat detection & data protection",
        ],
      },
      {
        label: "Human & Physical Safety",
        items: [
          "Personal & industrial worker safety",
          "Emergency & disaster coordination",
          "Consent-based physical security",
        ],
      },
    ],
    futureCompanies: [
      "Averqon Cybersecurity",
      "Averqon Human Safety Technologies",
      "Averqon Physical Security Systems",
      "Averqon Identity & Protection",
    ],
  },
  {
    number: "04",
    id: "exploration",
    icon: Orbit,
    name: "Averqon Exploration",
    badge: "Earth & Space Combined",
    mission:
      "Explore, understand and develop technologies for Earth, space and beyond under one unified business.",
    pillars: [
      {
        label: "Earth Exploration",
        items: [
          "Climate, ocean & agri-technologies",
          "Water, resource & disaster monitoring",
          "Geospatial & renewable energy intel",
        ],
      },
      {
        label: "Space Exploration",
        items: [
          "Satellite systems & communications",
          "Earth observation & ground stations",
          "Space data platforms & robotics",
        ],
      },
    ],
    futureCompanies: [
      "Averqon Earth Intelligence",
      "Averqon Climate & Ocean Technologies",
      "Averqon Satellite Systems",
      "Averqon Space Exploration Systems",
    ],
  },
];

const capabilities = [
  {
    icon: Factory,
    number: "01",
    title: "Industrial & Enterprise Software",
    description:
      "Bring production, inventory, maintenance, ERP and workflow operations into one connected workspace.",
    tags: ["Manufacturing systems", "Operations dashboards", "Workflow automation"],
  },
  {
    icon: Workflow,
    number: "02",
    title: "Enterprise Integration & Data",
    description:
      "Connect business software, APIs, event streams and legacy equipment without isolated data silos.",
    tags: ["REST & OAuth2 APIs", "Event streaming", "Data pipelines"],
  },
  {
    icon: Network,
    number: "03",
    title: "Industrial IoT & Edge",
    description:
      "Connect equipment and sensors to capture live operating data and turn machine signals into action.",
    tags: ["Machine monitoring", "Edge computing", "Remote alerts"],
  },
  {
    icon: BrainCircuit,
    number: "04",
    title: "AI & Computer Vision",
    description:
      "Apply practical intelligence for visual inspection, predictive analytics, safety and decision-making.",
    tags: ["Visual inspection", "Anomaly detection", "Decision intelligence"],
  },
  {
    icon: Bot,
    number: "05",
    title: "Robotics & Automation",
    description:
      "Explore targeted automation for repetitive, high-volume and precision-focused physical operations.",
    tags: ["Warehouse automation", "Autonomous movement", "Automation pilots"],
  },
  {
    icon: Cpu,
    number: "06",
    title: "Security & Resilience",
    description:
      "Engineer secure-by-design applications, identity controls and safety-first digital infrastructure.",
    tags: ["Privacy by design", "Cloud security", "Identity protection"],
  },
];

const roadmap = [
  [
    "01",
    "Establish the Foundation",
    "Start as one legal entity focused on Digital Technologies. Build the brand, deliver one commercially viable B2B product, and research B2C opportunities in parallel.",
  ],
  [
    "02",
    "Core Business Subsidiaries",
    "Create separate legal entities for core businesses only when scale, customers, IP or regulation justify them, with independent leadership and financial accountability.",
  ],
  [
    "03",
    "Create Specialist Companies",
    "Form specialist companies beneath the four core businesses where dedicated product strategy, management and operating focus add clear value.",
  ],
  [
    "04",
    "International Expansion",
    "Expand into global markets through overseas subsidiaries, partnerships or joint ventures, supported by international corporate governance.",
  ],
];

const process = [
  [
    "01",
    "Understand the operation",
    "We learn your current process, constraints and the outcome that matters most.",
  ],
  [
    "02",
    "Design a practical solution",
    "We define the right mix of software, integrations, data, devices and security.",
  ],
  [
    "03",
    "Build and validate",
    "We develop a focused pilot and test it against real operating conditions.",
  ],
  [
    "04",
    "Deploy and improve",
    "We support rollout, measure outcomes and scale the solution with evidence.",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="status-dot" />
        <span className="announcement-text">
          Averqon Technologies Group — Engineering What&apos;s Next
        </span>
        <a href="#contact">
          Start a conversation <ArrowUpRight size={13} />
        </a>
      </div>

      <header className="header">
        <a
          className="brand"
          href="#home"
          aria-label="Averqon Technologies Group home"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Layers size={20} strokeWidth={2.2} />
          </span>
          <span>
            AVERQON<span className="brand-period">.</span>
            <small>TECHNOLOGIES GROUP</small>
          </span>
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>
            Group
          </a>
          <a href="#businesses" onClick={closeMenu}>
            Core Businesses
          </a>
          <a href="#digital-divisions" onClick={closeMenu}>
            B2B &amp; B2C
          </a>
          <a href="#capabilities" onClick={closeMenu}>
            Capabilities
          </a>
          <a href="#roadmap" onClick={closeMenu}>
            Roadmap
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Contact us <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="eyebrow">
              <span /> ONE GROUP. FOUR CORE BUSINESSES.
            </div>
            <h1>
              Engineering
              <br />
              <em>what&apos;s next</em>
              <br />
              for the world.
            </h1>
            <p className="hero-copy">
              Averqon Technologies Group is building a global technology group
              across digital software, artificial intelligence, robotics,
              security, Earth technology and space exploration.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#businesses">
                Explore core businesses <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#contact">
                Discuss a project <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon">
                <Globe2 size={18} />
              </div>
              <span>
                Federated architecture. Practical foundation.
                <br />
                <b>Built to grow from focused software to global impact.</b>
              </span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Averqon Technologies Group four-business architecture visual"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core">
              <div className="core-top">
                <span className="live-dot" /> GROUP MODEL <b>FEDERATED</b>
              </div>
              <div className="core-icon">
                <Layers size={52} strokeWidth={1.2} />
              </div>
              <div className="core-label">
                AVERQON <span>GROUP</span>
              </div>
              <div className="core-caption">4 CORE BUSINESSES</div>
            </div>
            <div className="float-card card-sensor">
              <span className="float-icon">
                <Gauge size={17} />
              </span>
              <div>
                <small>01 • DIGITAL</small>
                <b>B2B &amp; B2C Software</b>
              </div>
            </div>
            <div className="float-card card-ai">
              <span className="float-icon purple">
                <BrainCircuit size={17} />
              </span>
              <div>
                <small>02 • ADVANCED</small>
                <b>AI, IoT &amp; Robotics</b>
              </div>
              <Sparkles size={15} className="spark" />
            </div>
            <div className="float-card card-data">
              <span className="float-icon teal">
                <Compass size={17} />
              </span>
              <div>
                <small>03 &amp; 04 • PROTECT &amp; EXPLORE</small>
                <b>Security • Earth • Space</b>
              </div>
            </div>
            <div className="visual-cross cross-a">+</div>
            <div className="visual-cross cross-b">+</div>
          </div>

          <div className="hero-bottom">
            <span>DIGITAL</span>
            <i /> <span>ADVANCED</span>
            <i /> <span>SECURITY</span>
            <i /> <span>EXPLORATION</span>
            <span className="scroll-note">
              SCROLL TO EXPLORE <ArrowDownRight size={14} />
            </span>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 / GROUP IDENTITY &amp; ARCHITECTURE</div>
          <div className="intro-layout">
            <h2>
              One parent group. <span>Four core businesses.</span> Built for the
              long term.
            </h2>
            <div className="intro-text">
              <p>
                Our purpose is to engineer technologies that improve businesses,
                empower people, protect our world and expand the boundaries of
                human capability.
              </p>
              <p>
                Rather than creating too many independent subsidiaries early on,
                Averqon combines related domains into four core businesses under
                a federated operating model — central group governance paired
                with independent business accountability.
              </p>
              <a href="#businesses" className="inline-link">
                See the four businesses <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <strong>01</strong>
              <span>
                Parent group
                <br />
                with central strategy
              </span>
            </div>
            <div>
              <strong>04</strong>
              <span>
                Core businesses
                <br />
                under one brand
              </span>
            </div>
            <div>
              <strong>B2B + B2C</strong>
              <span>
                Separate divisions
                <br />
                in Digital Technologies
              </span>
            </div>
            <div>
              <strong>Federated</strong>
              <span>
                Ready for specialist
                <br />
                companies over time
              </span>
            </div>
          </div>
        </section>

        <section className="businesses section-pad" id="businesses">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / CORPORATE PORTFOLIO</div>
              <h2>
                Four core businesses.
                <br />
                <span>Future-ready by design.</span>
              </h2>
            </div>
            <p>
              Each core business unites related technologies under one clear
              mission and can expand into specialist companies as scale,
              customers and operational independence justify them.
            </p>
          </div>

          <div className="business-grid">
            {coreBusinesses.map((biz) => {
              const Icon = biz.icon;
              return (
                <article className="business-card" key={biz.id} id={biz.id}>
                  <div className="business-card-top">
                    <span className="business-number">{biz.number}</span>
                    <span className="business-badge">{biz.badge}</span>
                    <Icon size={24} strokeWidth={1.6} className="business-icon" />
                  </div>
                  <h3>{biz.name}</h3>
                  <p className="business-mission">{biz.mission}</p>

                  <div className="business-pillars">
                    {biz.pillars.map((pillar) => (
                      <div className="pillar-box" key={pillar.label}>
                        <h4>{pillar.label}</h4>
                        <ul>
                          {pillar.items.map((item) => (
                            <li key={item}>
                              <Check size={14} /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="future-companies">
                    <span className="future-label">
                      Potential future specialist companies
                    </span>
                    <div className="tag-list">
                      {biz.futureCompanies.map((company) => (
                        <span key={company}>{company}</span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="divisions section-pad" id="digital-divisions">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / DIGITAL TECHNOLOGIES DIVISIONS</div>
              <h2>
                Two distinct markets.
                <br />
                <span>One Digital Technologies company.</span>
              </h2>
            </div>
            <p>
              B2B and B2C remain separate internal operating divisions with
              dedicated customer strategies, pricing, sales, support and
              metrics — while sharing core platform foundations.
            </p>
          </div>

          <div className="division-grid">
            <article className="division-card division-b2b">
              <div className="division-label">
                <Factory size={18} /> B2B / ENTERPRISE DIVISION
              </div>
              <h3>
                Industrial &amp; Enterprise
                <br />
                <em>Software</em>
              </h3>
              <p>
                Our initial commercial focus: practical B2B software that helps
                industrial and enterprise teams run connected operations.
              </p>
              <ul>
                <li>
                  <Check size={15} /> Industrial &amp; manufacturing management
                </li>
                <li>
                  <Check size={15} /> ERP, workflow &amp; business automation
                </li>
                <li>
                  <Check size={15} /> Supply-chain, asset &amp; maintenance tools
                </li>
                <li>
                  <Check size={15} /> Enterprise integration &amp; API platforms
                </li>
              </ul>
              <a href="#capabilities" className="division-link">
                Explore technical capabilities <ArrowUpRight size={16} />
              </a>
            </article>

            <article className="division-card division-b2c">
              <div className="division-label">
                <Network size={18} /> B2C / CONSUMER DIVISION
              </div>
              <h3>
                Consumer Digital
                <br />
                <em>Applications</em>
              </h3>
              <p>
                Parallel research and future product development aimed at
                everyday consumer usefulness, community and digital commerce.
              </p>
              <ul>
                <li>
                  <Check size={15} /> Consumer &amp; personal productivity apps
                </li>
                <li>
                  <Check size={15} /> E-commerce &amp; online marketplaces
                </li>
                <li>
                  <Check size={15} /> Social &amp; communication platforms
                </li>
                <li>
                  <Check size={15} /> Education, career &amp; lifestyle apps
                </li>
              </ul>
              <span className="division-note">
                Explored in parallel without diluting initial B2B execution.
              </span>
            </article>
          </div>

          <div className="shared-platform">
            <div>
              <span className="section-kicker">
                INITIAL SHARED TECHNOLOGY STACK
              </span>
              <h3>Build pragmatic. Scale cleanly.</h3>
            </div>
            <p>
              Starting with a modular monolith on proven, battle-tested
              enterprise technologies — avoiding premature microservices while
              keeping authentication, APIs, data and security cleanly separated.
            </p>
            <div className="platform-tags">
              <span>Java &amp; Spring Boot</span>
              <span>React &amp; TypeScript</span>
              <span>PostgreSQL / MySQL</span>
              <span>Spring Security</span>
              <span>Apache Kafka</span>
              <span>Apache Camel</span>
            </div>
          </div>
        </section>

        <section className="solutions section-pad" id="capabilities">
          <div className="section-heading">
            <div>
              <div className="section-kicker">04 / TECHNICAL CAPABILITIES</div>
              <h2>
                Technology that
                <br />
                <span>does the work.</span>
              </h2>
            </div>
            <p>
              From modular B2B platforms and API integrations today to connected
              devices, AI, security and exploration systems over time.
            </p>
          </div>
          <div className="service-grid">
            {capabilities.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span>{service.number}</span>
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tag-list">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contact" aria-label={`Discuss ${service.title}`}>
                    <ArrowUpRight size={18} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="roadmap-band" id="roadmap">
          <div className="section-kicker light">05 / LONG-TERM GROWTH STRATEGY</div>
          <h2>
            Start focused.
            <br />
            <span>Expand with evidence.</span>
          </h2>
          <div className="roadmap-steps">
            {roadmap.map(([num, title, desc]) => (
              <div key={num}>
                <b>{num}</b>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <p className="roadmap-footnote">
            New legal entities and specialist companies are created only when
            scale, customers, IP, regulation or operational independence justify
            them. Incorporation decisions are reviewed with qualified legal and
            tax professionals in India.
          </p>
        </section>

        <section className="feature-band">
          <div className="feature-art">
            <div className="blueprint-grid" />
            <div className="blueprint-ring ring-a" />
            <div className="blueprint-ring ring-b" />
            <div className="blueprint-chip">
              <Zap size={30} />
              <span>
                ENGINEERING
                <br />
                WHAT&apos;S NEXT
              </span>
            </div>
            <div className="blueprint-line line-a" />
            <div className="blueprint-line line-b" />
            <div className="blueprint-node node-a" />
            <div className="blueprint-node node-b" />
            <div className="blueprint-node node-c" />
          </div>
          <div className="feature-copy">
            <div className="section-kicker light">
              FEDERATED GOVERNANCE &amp; VALUES
            </div>
            <h2>
              Responsible tech.
              <br />
              <span>Real-world impact.</span>
            </h2>
            <p>
              Every product across Averqon follows clear principles: privacy by
              design, consent-based systems, secure engineering and pragmatic
              value for real organisations and people.
            </p>
            <ul>
              <li>
                <Check size={16} /> Start with a focused, commercially useful product
              </li>
              <li>
                <Check size={16} /> Validate with customers before scaling
              </li>
              <li>
                <Check size={16} /> Build for global standards from day one
              </li>
            </ul>
            <a className="button button-light" href="#contact">
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="approach section-pad" id="approach">
          <div className="section-heading">
            <div>
              <div className="section-kicker">06 / HOW WE WORK</div>
              <h2>
                From challenge
                <br />
                <span>to real progress.</span>
              </h2>
            </div>
            <p>
              A disciplined, collaborative process keeps engineering grounded in
              business requirements and focused on measurable outcomes.
            </p>
          </div>
          <div className="process-list">
            {process.map(([num, title, desc]) => (
              <div className="process-item" key={num}>
                <span className="process-number">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-orb orb-one" />
          <div className="cta-orb orb-two" />
          <div className="cta-content">
            <div className="section-kicker light">
              07 / LET&apos;S BUILD SOMETHING USEFUL
            </div>
            <h2>
              Ready to build
              <br />
              what&apos;s next together?
            </h2>
            <p>
              Tell us about your operational challenge, enterprise integration
              or partnership idea. Let&apos;s explore a practical path forward.
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="success-message">
                <span>
                  <Check size={22} />
                </span>
                <h3>Thanks for reaching out.</h3>
                <p>
                  Your message has been captured in this demo. Connect the form
                  to an email or CRM service before publishing.
                </p>
                <button type="button" onClick={() => setSubmitted(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-heading">
                  Start a conversation{" "}
                  <span>We&apos;d love to hear from you.</span>
                </div>
                <label>
                  Your name
                  <input required name="name" placeholder="Enter your name" />
                </label>
                <label>
                  Work email
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  Area of interest
                  <select name="interest" defaultValue="">
                    <option value="" disabled>
                      Select a core business or topic
                    </option>
                    <option>Digital Technologies — B2B Enterprise Software</option>
                    <option>Digital Technologies — B2C Consumer Product</option>
                    <option>Enterprise Integration (APIs / Kafka / Camel)</option>
                    <option>Advanced Technologies — AI, IoT or Robotics</option>
                    <option>Security — Cyber or Human Safety</option>
                    <option>Exploration — Earth &amp; Space Technologies</option>
                    <option>Strategic Partnership / Other</option>
                  </select>
                </label>
                <label>
                  Tell us a little about it
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Describe your challenge or idea..."
                  />
                </label>
                <button
                  className="button button-primary form-submit"
                  type="submit"
                >
                  Send enquiry <ArrowUpRight size={16} />
                </button>
                <small className="form-note">
                  Demo form — connect a form backend before going live.
                </small>
              </>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <Layers size={20} />
          </span>
          <span>
            AVERQON<span className="brand-period">.</span>
            <small>TECHNOLOGIES GROUP</small>
          </span>
        </a>
        <p>
          Engineering What&apos;s Next. One Group. Four Core Businesses.
          Multiple Specialised Companies.
        </p>
        <div className="footer-right">
          <a href="#businesses">Core Businesses</a>
          <a href="#digital-divisions">B2B &amp; B2C</a>
          <a href="#contact">Contact</a>
          <span>
            © {new Date().getFullYear()} Averqon Technologies Group. Proposed
            names and marks pending legal clearance.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
