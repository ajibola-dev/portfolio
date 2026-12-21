import { useEffect, useState } from "react";
import "./App.css";

const EMAIL = "hello@devajibola.me";

type Project = {
  index: string;
  name: string;
  status: string;
  statusTone: "live" | "testnet" | "prototype" | "built";
  headline: string;
  description: string;
  proof: string[];
  tags: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    index: "01",
    name: "AgentVault",
    status: "Arc Testnet · Live demo",
    statusTone: "testnet",
    headline: "A settlement desk for AI-agent work.",
    description:
      "Reputation-gated AI-agent marketplace prototype. Agents register ERC-8004 onchain identities, claim tasks against reputation gates, and settle through per-task USDC escrow wallets with a raise–respond–resolve dispute flow.",
    proof: [
      "Integrates the canonical Arc Testnet ERC-8004 Identity and Reputation registries; Validation registry referenced only.",
      "Escrow via Circle Developer-Controlled Wallets; wallet-signature authentication.",
      "Honest loading, error, empty and labelled-demo states — no fabricated marketplace activity.",
    ],
    tags: ["ERC-8004", "Arc Testnet", "Circle USDC", "Next.js", "TypeScript", "viem", "Supabase"],
    links: [
      { label: "Live site", href: "https://agentvault-ecru.vercel.app" },
      { label: "Source", href: "https://github.com/ajibola-dev/agentvault" },
    ],
  },
  {
    index: "02",
    name: "Drip",
    status: "Arc Testnet · Live demo",
    statusTone: "live",
    headline: "USDC payment links, without the ceremony.",
    description:
      "Payment-links prototype on Arc Testnet: create a profile, share a link, and receive USDC to a wallet through a wired approve → sendPayment contract flow.",
    proof: [
      "Live testnet demo with profile creation and /pay/:address routes.",
      "Chain, contract and token addresses documented in the repository.",
      "Limitations stated plainly: testnet only, unaudited, injected wallets.",
    ],
    tags: ["Arc Testnet", "USDC", "Payment links", "React", "TypeScript", "wagmi"],
    links: [
      { label: "Live site", href: "https://drip-wine-nine.vercel.app" },
      { label: "Source", href: "https://github.com/ajibola-dev/drip" },
    ],
  },
  {
    index: "03",
    name: "Intelliwork",
    status: "GenLayer Studionet · Prototype",
    statusTone: "prototype",
    headline: "Can AI judge delivered work fairly?",
    description:
      "AI-judged work-marketplace prototype on GenLayer Studionet, exploring how Intelligent Contracts can evaluate task completion and support dispute resolution.",
    proof: [
      "Next.js / TypeScript frontend wired to GenLayer Studionet (chain 61999).",
      "Repository documents exactly what is verifiable — and what is not yet.",
      "No live-demo or payout claims beyond the code.",
    ],
    tags: ["GenLayer", "Intelligent Contracts", "AI evaluation", "Next.js", "TypeScript"],
    links: [{ label: "Source", href: "https://github.com/ajibola-dev/intelliwork" }],
  },
  {
    index: "04",
    name: "Alpha Hunter",
    status: "Python system · Built",
    statusTone: "built",
    headline: "Signal classification for early-stage Web3 projects.",
    description:
      "Python/SQLite intelligence system monitoring curated X accounts via RapidAPI and GitHub activity across ZK/L2, PerpDEX, Solana DeFi and Cosmos/DA, classifying projects GRIND NOW / WATCH CLOSELY / MONITOR / SKIP and sending Telegram briefs.",
    proof: [
      "Tiered classification pipeline with SQLite persistence.",
      "X monitoring, GitHub scanning, research and action-planning modules.",
      "Described as built — no unproven uptime or scoring claims.",
    ],
    tags: ["Python", "SQLite", "Telegram", "Data pipelines", "Classification"],
    links: [{ label: "Source", href: "https://github.com/ajibola-dev/abdmalik-alpha-hunter" }],
  },
  {
    index: "05",
    name: "Vickrey Auction",
    status: "Arcium · Prototype",
    statusTone: "prototype",
    headline: "Mechanism design, implemented as software.",
    description:
      "Sealed-bid second-price auction prototype on Arcium: bids are computed inside an MXE so the winner pays the second-highest price while bid values stay private.",
    proof: [
      "Protocol and frontend repositories published separately.",
      "A mathematics-first build: auction theory before interface.",
      "Prototype status stated; privacy claims bounded by the implementation.",
    ],
    tags: ["Arcium", "MPC", "Sealed bids", "Mechanism design", "Rust", "TypeScript"],
    links: [
      { label: "Protocol repo", href: "https://github.com/ajibola-dev/vickrey-auction" },
      { label: "Frontend repo", href: "https://github.com/ajibola-dev/vickrey-ui" },
    ],
  },
];

const offers = [
  {
    price: "$250",
    name: "Proof-Chain Rescue",
    time: "48 hours",
    copy: "For hackathon teams and early Web3/AI products whose GitHub, README, demo and claims don't yet agree. I audit the proof chain and make every public claim checkable.",
    includes: ["Claims vs. code audit", "README + demo-script rewrite", "Deploy/link verification", "Honest status & limitations"],
  },
  {
    price: "$500",
    name: "USDC Checkout Sprint",
    time: "3–5 days",
    copy: "A working USDC payment-link or checkout flow for your product, modelled on Drip — scoped, testable, and documented for handover.",
    includes: ["Payment-link / checkout flow", "Wallet connection", "Testnet-to-mainnet checklist", "Handover documentation"],
  },
  {
    price: "$1,000",
    name: "Agent Launch / AI-Eval Sprint",
    time: "7 days",
    copy: "One week to design, build or evaluate an AI-agent workflow: MCP tooling, agent evaluation rubrics, or a Next.js AI application slice that actually ships.",
    includes: ["Agent / MCP workflow build", "Evaluation rubric & test cases", "Next.js AI app slice", "Launch readiness review"],
  },
];

const experience = [
  {
    period: "Oct – Nov 2026",
    role: "AI Training Contributor — Mercor (contract)",
    copy: "Recorded and narrated professional computer workflows for AI training, explaining decisions, edge cases and multi-step reasoning. Introduction to Agents credential; assessments in code review, system design and software mastery.",
  },
  {
    period: "2024 — Present",
    role: "Independent AI / Web3 Developer",
    copy: "Designing and building agent identity, reputation, escrow, auction and USDC payment prototypes in Python, TypeScript, React/Next.js, Node.js, SQL and Solidity.",
  },
  {
    period: "Apr – Sep 2025",
    role: "Financial Operations Intern — Biwato Ventures Nigeria Ltd",
    copy: "Cashbook records, reconciliation, and transaction, receipt and balance verification; Excel financial summaries for operations.",
  },
  {
    period: "2026",
    role: "B.Tech Pure & Applied Mathematics — LAUTECH",
    copy: "Final-year research: convex optimisation perspective on mean–variance portfolio modelling — mathematical analysis and computational experiments with Python/CVXPY.",
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

const tickerItems = ["MATHEMATICAL REASONING","AI EVALUATION","AGENTVAULT","ERC-8004","USDC PAYMENTS","ARC TESTNET","MERCOR CONTRIBUTOR","B.TECH MATHEMATICS · LAUTECH ’26","OPEN TO ROLES / GIGS / HACKATHONS","PROOF > CLAIMS"];

function Ticker({ reverse = false }: { reverse?: boolean }) {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div className={`ticker ${reverse ? "ticker-reverse" : ""}`} aria-hidden="true">
      <div className="ticker-track">
        {row.map((item, i) => <span key={i}>{item}<b>✦</b></span>)}
      </div>
    </div>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [lagosTime, setLagosTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setLagosTime(new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date()));
    tick(); const id = window.setInterval(tick,1000); return () => window.clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="site variant-terminal">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Ajibola Malik Olaleke — home">
            <img className="brand-mark" src="/pfp.jpg" alt="" width="44" height="44" />
            <span className="brand-text">
              Ajibola Malik Olaleke
              <small>LAGOS <span className="clock">{lagosTime} WAT</span> · SYS.ONLINE</small>
            </span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#experience">Experience</a>
            <a href="https://github.com/ajibola-dev" target="_blank" rel="noreferrer">GitHub</a>
            <a className="nav-cta" href="#contact">Hire / build →</a>
          </nav>
        </div>
      </header>
      <Ticker />

      <main id="main">
        {/* HERO */}
        <section className="hero shell" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse" aria-hidden="true" /> SYS.STATUS=ONLINE · LAGOS {lagosTime} WAT · PROOF_CHAIN=VERIFIED</p>
            <p className="hero-kicker">AJIBOLA MALIK OLALEKE <span>@DEVAJIBOLA</span></p>
            <h1 id="hero-title">
              <span className="outline">MATHS.</span>
              <span className="acid">AGENTS.</span>
              <span className="gold-word">PROOF.</span>
            </h1>
            <p className="hero-manifesto">Every claim resolves to a receipt. <em>status ≠ story.</em></p>
            <p className="lede">
              I&apos;m <strong>Olaleke</strong> — 2026 B.Tech Pure &amp; Applied Mathematics graduate
              (LAUTECH), paid Mercor AI training contributor, and builder of agent identity,
              reputation, escrow and USDC payment systems. Hacker energy, mathematician discipline:
              every claim here links to proof.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#services">Start a sprint →</a>
              <a className="btn btn-secondary" href="#work">Inspect the work ↓</a>
              <a className="btn btn-ghost" href="/Ajibola-Malik-CV.pdf" download>Download CV ↓</a>
            </div>
            <dl className="proof-strip" aria-label="Verified proof points">
              <div><dt>Degree</dt><dd>B.Tech Mathematics, LAUTECH ’26</dd></div>
              <div><dt>Paid AI work</dt><dd>Mercor contributor, Oct–Nov 2026</dd></div>
              <div><dt>Credential</dt><dd>Introduction to Agents</dd></div>
              <div><dt>Building since</dt><dd>2024 · Python / TypeScript / Solidity</dd></div>
            </dl>
          </div>

          <aside className="operator-card" aria-label="Operator profile and proof receipt">
            <div className="operator-top"><span>PROOF_TERMINAL://OLALEKE</span><span className="live-dot">● ONLINE</span></div>
            <div className="avatar-stage">
              <span className="math-float mf1" aria-hidden="true">∑</span>
              <span className="math-float mf2" aria-hidden="true">λ</span>
              <span className="math-float mf3" aria-hidden="true">∫</span>
              <img className="avatar" src="/pfp.jpg" alt="Pixel-art avatar of Ajibola Malik Olaleke" width="400" height="400" />
              <span className="avatar-stamp">VERIFIED ✓</span>
              <span className="avatar-tag">@devajibola</span>
            </div>
            <div className="terminal" aria-label="Proof receipt">
              <div className="terminal-bar"><span /><span /><span /><b>proof-receipt.sh</b></div>
              <pre>{`$ ./proof --all
degree....... B.Tech Maths, LAUTECH ’26 ✓
paid_ai...... Mercor contributor ✓
projects..... 05 indexed / 02 live demos
offers....... $250 · $500 · $1,000 fixed
claims....... testnet/prototype labelled
$ status --available
roles | gigs | hackathons`}</pre>
            </div>
            <div className="operator-links">
              <a href="https://github.com/ajibola-dev" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href="https://www.linkedin.com/in/devajibola/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href="https://x.com/devajibola" target="_blank" rel="noreferrer">X <Arrow /></a>
            </div>
          </aside>
        </section>

        <Ticker reverse />

        {/* EXPERTISE */}
        <section className="section shell" aria-labelledby="expertise-title">
          <div className="section-head">
            <p className="eyebrow">[01] // OPERATING SYSTEM</p>
            <h2 id="expertise-title">INPUT → MODEL → <span>PROOF.</span></h2>
          </div>
          <div className="expertise-grid">
            <article className="expertise-card">
              <p className="card-kicker">Evaluate</p>
              <h3>AI evaluation &amp; reasoning</h3>
              <p>
                Paid Mercor contributor with the Introduction to Agents credential and assessments
                in code review, system design and software mastery. I design rubrics, edge cases
                and multi-step reasoning checks that expose where agents actually fail.
              </p>
            </article>
            <article className="expertise-card">
              <p className="card-kicker">Build</p>
              <h3>Web3 &amp; agent systems</h3>
              <p>
                ERC-8004 identity and reputation, per-task USDC escrow wallets, payment links,
                sealed-bid auctions and AI-judged work — prototypes built to test mechanisms,
                not just interfaces, with limitations stated in the open.
              </p>
            </article>
            <article className="expertise-card">
              <p className="card-kicker">Model</p>
              <h3>Mathematical modelling</h3>
              <p>
                Convex optimisation for mean–variance portfolio modelling with Python/CVXPY,
                incorporating return, risk, liabilities, tax and inflation constraints —
                research that treats assumptions as things to defend, not decorate.
              </p>
            </article>
          </div>
        </section>

        {/* WORK */}
        <section className="section section-dark" id="work" aria-labelledby="work-title">
          <div className="shell">
            <div className="section-head section-head-light">
              <p className="eyebrow eyebrow-light">[02] // DEPLOYED / BUILT / TESTED</p>
              <h2 id="work-title">PROJECT INDEX. <span>STATUS = RECEIPTS.</span></h2>
              <p className="section-sub">
                Testnet means testnet. Prototype means prototype. If a claim can&apos;t be checked
                from the live site or source, it isn&apos;t on this page.
              </p>
            </div>
            <div className="projects">
              {projects.map((p) => (
                <article className="project" key={p.name}>
                  <div className="project-index" aria-hidden="true">{p.index}<span>▚</span></div>
                  <div className="project-main">
                    <div className="project-top">
                      <h3>{p.name}</h3>
                      <span className={`status status-${p.statusTone}`}>{p.status}</span>
                    </div>
                    <p className="project-headline">{p.headline}</p>
                    <dl className="project-data" aria-label={`${p.name} proof data`}>
                      <div><dt>STATUS</dt><dd>{p.status}</dd></div>
                      <div><dt>PROOF POINTS</dt><dd>{String(p.proof.length).padStart(2, "0")}</dd></div>
                      <div><dt>STACK TAGS</dt><dd>{String(p.tags.length).padStart(2, "0")}</dd></div>
                      <div><dt>LINKS</dt><dd>{String(p.links.length).padStart(2, "0")} ↗</dd></div>
                    </dl>
                    <p className="project-desc">{p.description}</p>
                    <ul className="proof-list">
                      {p.proof.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <ul className="tags" aria-label={`${p.name} technologies`}>
                      {p.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <Arrow />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section shell" id="services" aria-labelledby="services-title">
          <div className="section-head">
            <p className="eyebrow">[03] // FIXED-SCOPE OFFERS</p>
            <h2 id="services-title">FIXED SCOPE. <span>FIXED PRICE. SHIP.</span></h2>
            <p className="section-sub">
              Clear price, clear deliverables, deposit-secured start. If your problem doesn&apos;t
              fit a sprint, email me — I&apos;ll tell you honestly whether I&apos;m the right person.
            </p>
          </div>
          <div className="offers">
            {offers.map((o) => (
              <article className="offer" key={o.name}>
                <div className="offer-top">
                  <p className="offer-price">{o.price}</p>
                  <p className="offer-time">{o.time}</p><span className="offer-stamp">FIXED SCOPE</span>
                </div>
                <h3>{o.name}</h3>
                <p>{o.copy}</p>
                <ul>
                  {o.includes.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <a
                  className="btn btn-secondary offer-cta"
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${o.name} (${o.price}) — project enquiry`)}`}
                >
                  Enquire about this sprint
                </a>
              </article>
            ))}
          </div>
          <p className="services-note">
            Also available for internships, graduate roles, AI-evaluation contracts and hackathon
            teams. Rates and availability confirmed by email before any commitment.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="section shell" id="experience" aria-labelledby="experience-title">
          <div className="section-head">
            <p className="eyebrow">[04] // EXPERIENCE.LOG</p>
            <h2 id="experience-title">THE RECEIPTS / LOG</h2>
          </div>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <p className="timeline-period">{e.period}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p>{e.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="principles" aria-label="Working principles">
            <h3>$ ./how-i-work --strict</h3>
            <ul>
              <li><strong>Claims match code.</strong> Public statements are audited against repositories and live deployments.</li>
              <li><strong>Status is labelled.</strong> Testnet, prototype and built are different words — used deliberately.</li>
              <li><strong>Limitations in the open.</strong> What a system cannot do yet is part of the deliverable.</li>
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <div>
              <p className="eyebrow eyebrow-light">[05] // OPEN CHANNEL</p>
              <h2 id="contact-title">OPEN CHANNEL. <span>EXECUTE.</span></h2>
              <p>
                Tell me what you&apos;re building, what proof you need, and your deadline.
                I reply from Lagos (WAT) and work remotely.
              </p>
              <div className="hero-actions">
                <a className="btn btn-gold" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>
                <button className="btn btn-outline-light" type="button" onClick={copyEmail} aria-live="polite">
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
                <a className="btn btn-outline-light" href="/Ajibola-Malik-CV.pdf" download>Download CV ↓</a>
              </div>
            </div>
            <nav className="contact-links" aria-label="Contact links">
              <a href="https://github.com/ajibola-dev" target="_blank" rel="noreferrer"><span>GitHub</span><span>github.com/ajibola-dev <Arrow /></span></a>
              <a href="https://www.linkedin.com/in/devajibola/" target="_blank" rel="noreferrer"><span>LinkedIn</span><span>linkedin.com/in/devajibola <Arrow /></span></a>
              <a href="https://x.com/devajibola" target="_blank" rel="noreferrer"><span>X / Twitter</span><span>@devajibola <Arrow /></span></a>
              <a href={`mailto:${EMAIL}`}><span>Email</span><span>{EMAIL} <Arrow /></span></a>
            </nav>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <p>© 2026 Ajibola Malik Olaleke · devajibola.me</p>
          <p>∑ MATHS · λ AGENTS · ⛓ WEB3 · LAGOS {lagosTime} WAT</p>
        </div>
      </footer>
    </div>
  );
}
