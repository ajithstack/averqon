import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  BrainCircuit,
  Check,
  ChevronDown,
  Cpu,
  Factory,
  Gauge,
  Mail,
  Menu,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Factory,
    number: "01",
    title: "Industrial Software",
    description:
      "Bring production, inventory, maintenance and quality workflows into one connected workspace.",
    tags: [
      "Manufacturing systems",
      "Operations dashboards",
      "Workflow automation",
    ],
  },
  {
    icon: Network,
    number: "02",
    title: "Industrial IoT",
    description:
      "Connect equipment and sensors to capture live operating data and make it useful to your team.",
    tags: ["Machine monitoring", "Sensor connectivity", "Remote alerts"],
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "AI & Computer Vision",
    description:
      "Turn visual and operational data into practical insights for inspection, safety and decision-making.",
    tags: ["Visual inspection", "Anomaly detection", "Predictive insights"],
  },
  {
    icon: Bot,
    number: "04",
    title: "Robotics & Automation",
    description:
      "Explore practical automation for repetitive, high-volume and precision-focused operations.",
    tags: ["Robotic integration", "Material movement", "Automation pilots"],
  },
  {
    icon: Cpu,
    number: "05",
    title: "Embedded Engineering",
    description:
      "Develop connected electronic devices, controllers and edge systems for real-world environments.",
    tags: ["Embedded firmware", "Edge devices", "Custom electronics"],
  },
  {
    icon: Workflow,
    number: "06",
    title: "System Integration",
    description:
      "Connect business software, industrial equipment and cloud platforms without isolated data silos.",
    tags: ["API integration", "Data pipelines", "Legacy connectivity"],
  },
];

const process = [
  [
    "01",
    "Understand the operation",
    "We learn your current process, constraints and the outcome that matters.",
  ],
  [
    "02",
    "Design a practical solution",
    "We define the right combination of software, data, devices and automation.",
  ],
  [
    "03",
    "Build and validate",
    "We develop a focused pilot and test it against real operating conditions.",
  ],
  [
    "04",
    "Deploy and improve",
    "We support rollout, measure results and improve the solution over time.",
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
        Engineering practical digital solutions for industry
        <a href="#contact">
          Talk to our team <ArrowUpRight size={13} />
        </a>
      </div>

      <header className="header">
        <a
          className="brand"
          href="#home"
          aria-label="Averqon home"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Factory size={21} strokeWidth={2.1} />
          </span>
          <span>
            AVERQON<span className="brand-period">.</span>
            <small>TECHNOLOGY GROUP</small>
          </span>
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#solutions" onClick={closeMenu}>
            Solutions
          </a>
          <a href="#divisions" onClick={closeMenu}>
            Business divisions
          </a>
          <a href="#approach" onClick={closeMenu}>
            Our approach
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Start a conversation <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="eyebrow">
              <span /> INDUSTRY, CONNECTED.
            </div>
            <h1>
              Make your
              <br />
              <em>operations</em>
              <br />
              work smarter.
            </h1>
            <p className="hero-copy">
              We bring software, industrial IoT, AI and automation together to
              solve real manufacturing and operational challenges.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Discuss your project <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#solutions">
                Explore solutions <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon">
                <ShieldCheck size={18} />
              </div>
              <span>
                Practical engineering. Clear outcomes.
                <br />
                <b>Built around your operation.</b>
              </span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Abstract industrial technology illustration"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core">
              <div className="core-top">
                <span className="live-dot" /> SYSTEM STATUS <b>CONNECTED</b>
              </div>
              <div className="core-icon">
                <Factory size={58} strokeWidth={1.1} />
              </div>
              <div className="core-label">
                INDUSTRY <span>4.0</span>
              </div>
              <div className="core-caption">CONNECTED OPERATIONS</div>
            </div>
            <div className="float-card card-sensor">
              <span className="float-icon">
                <Gauge size={17} />
              </span>
              <div>
                <small>LIVE MONITORING</small>
                <b>Machine health</b>
              </div>
              <span className="mini-wave">〰</span>
            </div>
            <div className="float-card card-ai">
              <span className="float-icon purple">
                <BrainCircuit size={17} />
              </span>
              <div>
                <small>INTELLIGENCE</small>
                <b>AI insights</b>
              </div>
              <Sparkles size={16} className="spark" />
            </div>
            <div className="float-card card-data">
              <span className="data-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <div>
                <small>DATA FLOW</small>
                <b>Real-time signals</b>
              </div>
            </div>
            <div className="visual-cross cross-a">+</div>
            <div className="visual-cross cross-b">+</div>
          </div>
          <div className="hero-bottom">
            <span>SOFTWARE</span>
            <i /> <span>CONNECTED DEVICES</span>
            <i /> <span>INTELLIGENT AUTOMATION</span>
            <span className="scroll-note">
              SCROLL TO EXPLORE <ArrowDownRight size={14} />
            </span>
          </div>
        </section>
        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 / WHAT WE DO</div>
          <div className="intro-layout">
            <h2>
              Bridging the gap between <span>the factory floor</span> and the
              digital world.
            </h2>
            <div className="intro-text">
              <p>
                Industrial teams need more than disconnected tools. They need
                reliable systems that help people see what is happening,
                understand what matters and take action.
              </p>
              <p>
                Averqon is an industrial digital solutions company focused on
                building that connection — one useful solution at a time.
              </p>
              <a href="#approach" className="inline-link">
                How we work <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <strong>01</strong>
              <span>
                Practical-first
                <br />
                engineering
              </span>
            </div>
            <div>
              <strong>360°</strong>
              <span>
                Connected view
                <br />
                of operations
              </span>
            </div>
            <div>
              <strong>End-to-end</strong>
              <span>
                From concept
                <br />
                to deployment
              </span>
            </div>
            <div>
              <strong>Built to scale</strong>
              <span>
                Start focused
                <br />
                and grow confidently
              </span>
            </div>
          </div>
        </section>
        <section className="solutions section-pad" id="solutions">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / OUR CAPABILITIES</div>
              <h2>
                Technology that
                <br />
                <span>does the work.</span>
              </h2>
            </div>
            <p>
              From a single operational dashboard to connected equipment and
              intelligent automation, we help turn complex challenges into
              workable systems.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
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
        <section className="divisions section-pad" id="divisions">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / OUR BUSINESS DIVISIONS</div>
              <h2>
                One technology company.
                <br />
                <span>Two markets to serve.</span>
              </h2>
            </div>
            <p>
              We are building a technology portfolio that solves
              business-critical industrial problems and creates useful digital
              products for everyday consumers.
            </p>
          </div>
          <div className="division-grid">
            <article className="division-card division-b2b">
              <div className="division-label">
                <Factory size={18} /> BUSINESS TO BUSINESS
              </div>
              <h3>
                Industrial Digital
                <br />
                <em>Solutions</em>
              </h3>
              <p>
                Help manufacturers and industrial businesses connect operations,
                improve visibility and automate work.
              </p>
              <ul>
                <li>
                  <Check size={15} /> Industrial software and SaaS
                </li>
                <li>
                  <Check size={15} /> IoT, machine monitoring and AI
                </li>
                <li>
                  <Check size={15} /> Robotics and embedded systems
                </li>
                <li>
                  <Check size={15} /> System integration and automation
                </li>
              </ul>
              <a href="#solutions" className="division-link">
                Explore industrial capabilities <ArrowUpRight size={16} />
              </a>
            </article>
            <article className="division-card division-b2c">
              <div className="division-label">
                <Network size={18} /> BUSINESS TO CONSUMER
              </div>
              <h3>
                Consumer Digital
                <br />
                <em>Products</em>
              </h3>
              <p>
                Create accessible digital experiences that help people shop,
                connect, learn and get things done.
              </p>
              <ul>
                <li>
                  <Check size={15} /> Niche e-commerce and marketplaces
                </li>
                <li>
                  <Check size={15} /> Community and social platforms
                </li>
                <li>
                  <Check size={15} /> Consumer mobile applications
                </li>
                <li>
                  <Check size={15} /> AI-powered everyday tools
                </li>
              </ul>
              <span className="division-note">
                A focused product portfolio — starting with validated customer
                needs.
              </span>
            </article>
          </div>
          <div className="shared-platform">
            <div>
              <span className="section-kicker">
                SHARED TECHNOLOGY FOUNDATION
              </span>
              <h3>Build once. Reuse intelligently.</h3>
            </div>
            <p>
              Our product teams can share proven foundations for secure
              accounts, payments, notifications, analytics, cloud infrastructure
              and reliable APIs — while keeping each product's customer data and
              experience appropriately separated.
            </p>
            <div className="platform-tags">
              <span>Java & Spring Boot</span>
              <span>React & TypeScript</span>
              <span>Cloud & DevOps</span>
              <span>Data & AI</span>
              <span>Mobile apps</span>
            </div>
          </div>
        </section>
        <section className="roadmap-band">
          <div className="section-kicker light">A FOCUSED PATH TO GROWTH</div>
          <h2>
            Start focused.
            <br />
            <span>Expand with evidence.</span>
          </h2>
          <div className="roadmap-steps">
            <div>
              <b>01</b>
              <strong>Build the foundation</strong>
              <p>
                Deliver industrial software and integration projects; validate
                one useful SaaS product with real businesses.
              </p>
            </div>
            <div>
              <b>02</b>
              <strong>Connect intelligence</strong>
              <p>
                Expand into industrial IoT, machine data and applied AI once
                customer needs and pilots justify them.
              </p>
            </div>
            <div>
              <b>03</b>
              <strong>Grow the portfolio</strong>
              <p>
                Launch focused consumer products and communities after
                validating a clear audience and sustainable business model.
              </p>
            </div>
            <div>
              <b>04</b>
              <strong>Explore deep tech</strong>
              <p>
                Move into embedded devices and robotics through targeted
                prototypes and industry partnerships.
              </p>
            </div>
          </div>
          <p className="roadmap-footnote">
            This is a strategic direction, not a promise or fixed launch
            schedule. Each new product should earn its place through customer
            validation.
          </p>
        </section>
        \n{" "}
        <section className="feature-band">
          <div className="feature-art">
            <div className="blueprint-grid" />
            <div className="blueprint-ring ring-a" />
            <div className="blueprint-ring ring-b" />
            <div className="blueprint-chip">
              <Zap size={30} />
              <span>
                CONNECTED
                <br />
                INTELLIGENCE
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
              BUILT FOR REAL-WORLD OPERATIONS
            </div>
            <h2>
              Start with a problem.
              <br />
              <span>Build what works.</span>
            </h2>
            <p>
              Not every factory needs a robot on day one. Sometimes the biggest
              improvement starts with visibility, a better workflow or one
              connected sensor.
            </p>
            <ul>
              <li>
                <Check size={16} /> Start with a focused use case
              </li>
              <li>
                <Check size={16} /> Validate before scaling
              </li>
              <li>
                <Check size={16} /> Keep people and operations at the centre
              </li>
            </ul>
            <a className="button button-light" href="#contact">
              Explore a pilot project <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <section className="approach section-pad" id="approach">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / OUR APPROACH</div>
              <h2>
                From challenge
                <br />
                <span>to real progress.</span>
              </h2>
            </div>
            <p>
              A clear, collaborative process keeps projects grounded in your
              requirements and focused on measurable operational value.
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
              04 / LET'S BUILD SOMETHING USEFUL
            </div>
            <h2>
              Have an operational
              <br />
              challenge in mind?
            </h2>
            <p>
              Tell us what you are trying to improve. Let's explore a practical
              way to make it happen.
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
                  <span>We'd love to hear about your project.</span>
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
                  What would you like to improve?
                  <select name="interest" defaultValue="">
                    <option value="" disabled>
                      Select an area
                    </option>
                    <option>Industrial software</option>
                    <option>IoT and machine monitoring</option>
                    <option>AI and computer vision</option>
                    <option>Robotics and automation</option>
                    <option>Embedded systems</option>
                    <option>E-commerce or marketplace</option>
                    <option>Consumer or community app</option>
                    <option>AI consumer application</option>
                    <option>Other / Not sure yet</option>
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
            <Factory size={20} />
          </span>
          <span>
            AVERQON<span className="brand-period">.</span>
            <small>TECHNOLOGY GROUP</small>
          </span>
        </a>
        <p>Industrial and consumer technology, built around real needs.</p>
        <div className="footer-right">
          <a href="#solutions">Solutions</a>
          <a href="#divisions">Divisions</a>
          <a href="#contact">Contact</a>
          <span>
            © {new Date().getFullYear()} Averqon. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
