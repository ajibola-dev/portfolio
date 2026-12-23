import { useState, useEffect } from "react";

export default function App() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-GB", {
      timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
    }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("hello@devajibola.me"); }
    catch { window.location.href = "mailto:hello@devajibola.me"; return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sprints = [
    { price: "$250", name: "PROOF-CHAIN RESCUE", time: "48 hours", deposit: "50% deposit", copy: "README, deployment check, claims audit and a demo script that matches what your product actually does.", cta: "Start $250 sprint" },
    { price: "$500", name: "USDC CHECKOUT SPRINT", time: "3–5 days", deposit: "50% deposit", copy: "A focused USDC payment-link or checkout flow, wired end to end with clear states and honest testnet/mainnet labelling.", cta: "Start $500 sprint" },
    { price: "$1,000", name: "AGENT LAUNCH / AI-EVAL SPRINT", time: "7 days", deposit: "40% deposit", copy: "Ship or evaluate one AI-agent workflow: scoped build, evaluation checks, failure notes and a launch-ready proof chain.", cta: "Start $1,000 sprint" },
  ];

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --black: #080808;
          --white: #edede8;
          --green: #7cfc5e;
          --gray: #1c1c1c;
          --border: #222222;
          --mid: #9a9a94;
          --dim: #555550;
        }

        html { cursor: crosshair; scroll-behavior: smooth; }

        body {
          background: var(--black);
          color: var(--white);
          font-family: 'DM Mono', monospace;
          min-height: 100vh;
          overflow-x: hidden;
        }

        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px
          );
          pointer-events: none;
          z-index: 9999;
        }

        ::selection { background: var(--green); color: var(--black); }

        .ticker {
          background: var(--green);
          color: var(--black);
          font-size: 0.62rem;
          font-weight: 500;
          padding: 0.28rem 0;
          white-space: nowrap;
          overflow: hidden;
          letter-spacing: 0.09em;
        }
        .ticker-track { display: inline-block; animation: scroll 35s linear infinite; }
        @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }

        nav {
          border-bottom: 1px solid var(--border);
          padding: 1rem 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.25rem;
          letter-spacing: 0.14em;
          color: var(--green);
        }
        .nav-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-size: 0.58rem;
          letter-spacing: 0.13em;
          color: var(--mid);
          text-transform: uppercase;
        }
        .clock { color: var(--green); font-weight: 500; }
        .nav-link {
          color: var(--mid); text-decoration: none;
          transition: color 0.15s; border: none; background: none;
          cursor: crosshair; font-family: 'DM Mono', monospace;
          font-size: 0.58rem; letter-spacing: 0.13em; text-transform: uppercase; padding: 0;
        }
        .nav-link:hover { color: var(--green); }

        .hero {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 3rem;
          padding: 4rem 0 3rem;
          border-bottom: 1px solid var(--border);
          align-items: end;
        }
        .hero-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(4.5rem, 13vw, 9.5rem);
          line-height: 0.85;
          letter-spacing: -0.01em;
        }
        .hero-name .solid { color: var(--white); }
        .hero-name .green { color: var(--green); }
        .hero-name .outline { color: transparent; -webkit-text-stroke: 1px var(--white); }
        .hero-name .outline-g { color: transparent; -webkit-text-stroke: 1px var(--green); }

        .hero-meta {
          margin-top: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .hero-role {
          font-size: 0.72rem;
          color: var(--white);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .hero-sub {
          font-size: 0.68rem;
          color: var(--mid);
          letter-spacing: 0.08em;
          line-height: 1.9;
        }
        .hero-sub span { color: var(--white); }

        .hero-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.9rem;
          padding-bottom: 0.5rem;
        }
        .pfp-wrap { position: relative; width: fit-content; }
        .pfp {
          width: 130px; height: 130px;
          object-fit: cover;
          image-rendering: pixelated;
          border: 1px solid var(--border);
          display: block;
        }
        .pfp-tag {
          position: absolute; bottom: 0; left: 0; right: 0;
          background: var(--green); color: var(--black);
          font-size: 0.48rem; font-weight: 500;
          letter-spacing: 0.12em; text-align: center;
          padding: 0.18rem; text-transform: uppercase;
        }
        .status-pill {
          display: flex; align-items: center; gap: 0.4rem;
          font-size: 0.58rem; letter-spacing: 0.12em;
          color: var(--green); text-transform: uppercase;
          border: 1px solid rgba(124,252,94,0.2);
          padding: 0.28rem 0.6rem;
        }
        .dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--green);
          animation: blink 1.5s ease infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.15} }

        .open-to-work {
          font-size: 0.55rem; letter-spacing: 0.12em; text-transform: uppercase;
          color: #ffd700; border: 1px solid rgba(255,215,0,0.25);
          padding: 0.25rem 0.6rem;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border-bottom: 1px solid var(--border);
        }
        .stat {
          padding: 1.25rem 0;
          border-right: 1px solid var(--border);
          text-align: center;
        }
        .stat:last-child { border-right: none; }
        .stat-num {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.4rem; color: var(--white); line-height: 1;
        }
        .stat-num.g { color: var(--green); }
        .stat-label {
          font-size: 0.5rem; letter-spacing: 0.14em;
          color: var(--mid); text-transform: uppercase; margin-top: 0.25rem;
        }

        .focus-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          border-bottom: 1px solid var(--border);
        }
        .focus-item { padding: 1.5rem 1.5rem 1.5rem 0; border-right: 1px solid var(--border); }
        .focus-item + .focus-item { padding-left: 1.5rem; }
        .focus-item:last-child { border-right: none; }
        .focus-kicker {
          font-size: 0.52rem; letter-spacing: 0.14em; color: var(--green);
          text-transform: uppercase; margin-bottom: 0.55rem;
        }
        .focus-title {
          font-family: 'Bebas Neue', sans-serif; font-size: 1.55rem;
          letter-spacing: 0.03em; color: var(--white); line-height: 1; margin-bottom: 0.55rem;
        }
        .focus-copy { font-size: 0.68rem; line-height: 1.85; color: var(--mid); }
        .focus-copy strong { color: var(--white); font-weight: 400; }

        .section { border-bottom: 1px solid var(--border); }
        .section-head {
          display: flex; justify-content: space-between;
          align-items: baseline; padding: 1.5rem 0 1rem;
        }
        .section-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.8rem; letter-spacing: 0.05em;
          color: var(--white); line-height: 1;
        }
        .section-meta {
          font-size: 0.58rem; letter-spacing: 0.14em;
          color: var(--mid); text-transform: uppercase;
        }

        .projects { display: flex; flex-direction: column; }
        .project {
          display: grid;
          grid-template-columns: 2.5rem 1fr auto;
          gap: 1.5rem; align-items: start;
          padding: 1.5rem 0;
          border-bottom: 1px solid var(--border);
          text-decoration: none; color: inherit;
          position: relative; cursor: crosshair;
        }
        .project:last-child { border-bottom: none; }
        .project::after {
          content: ''; position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: var(--green);
          transform: scaleY(0); transform-origin: bottom;
          transition: transform 0.3s ease;
        }
        .project:hover::after { transform: scaleY(1); }
        .project-num {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.8rem; color: var(--dim); line-height: 1;
          padding-top: 0.3rem; transition: color 0.15s;
        }
        .project:hover .project-num { color: var(--green); }
        .project-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem; letter-spacing: 0.02em;
          line-height: 1; color: var(--white);
          margin-bottom: 0.4rem; transition: color 0.15s;
        }
        .project:hover .project-name { color: var(--green); }
        .project-desc {
          font-size: 0.72rem; line-height: 1.85;
          color: var(--mid); max-width: 540px; margin-bottom: 0.7rem;
        }
        .project-desc strong { color: var(--white); font-weight: 400; }
        .project-tags { display: flex; gap: 0.35rem; flex-wrap: wrap; }
        .ptag {
          font-size: 0.52rem; letter-spacing: 0.1em; text-transform: uppercase;
          border: 1px solid var(--border); color: var(--mid);
          padding: 0.18rem 0.45rem;
        }
        .project-side {
          display: flex; flex-direction: column;
          align-items: flex-end; gap: 0.6rem; padding-top: 0.3rem;
          min-width: 80px;
        }
        .badge {
          font-size: 0.52rem; letter-spacing: 0.12em;
          text-transform: uppercase; padding: 0.22rem 0.55rem; border: 1px solid;
        }
        .badge.live { color: var(--green); border-color: rgba(124,252,94,0.3); }
        .badge.building { color: #ff9f43; border-color: rgba(255,159,67,0.3); }
        .badge.shipped { color: #74b9ff; border-color: rgba(116,185,255,0.3); }
        .project-url {
          font-size: 0.55rem; color: var(--mid); text-decoration: none;
          letter-spacing: 0.08em; transition: color 0.15s; text-align: right;
        }
        .project:hover .project-url { color: var(--green); }
        .project-links { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.85rem; }
        .project-link {
          font-size: 0.58rem; letter-spacing: 0.11em; text-transform: uppercase;
          color: var(--white); text-decoration: none; border-bottom: 1px solid var(--dim);
          padding-bottom: 0.18rem; transition: color 0.15s, border-color 0.15s;
        }
        .project-link:hover { color: var(--green); border-color: var(--green); }

        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 3rem; padding: 3rem 0;
        }
        .contact-headline {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.8rem, 6.5vw, 5rem);
          line-height: 0.9; color: var(--white); margin-bottom: 1.75rem;
        }
        .contact-headline .g { color: var(--green); }
        .contact-headline .o { color: transparent; -webkit-text-stroke: 1px var(--white); }
        .contact-actions { display: flex; gap: 0.65rem; flex-wrap: wrap; }
        .btn {
          font-family: 'DM Mono', monospace;
          font-size: 0.62rem; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.7rem 1.1rem; cursor: crosshair;
          transition: all 0.15s; text-decoration: none;
          display: inline-block; border: none;
        }
        .btn-primary { background: var(--green); color: var(--black); }
        .btn-primary:hover { opacity: 0.82; }
        .btn-secondary { background: transparent; color: var(--white); border: 1px solid var(--border); }
        .btn-secondary:hover { border-color: var(--green); color: var(--green); }
        .btn-ghost { background: transparent; color: var(--mid); border: 1px solid var(--dim); }
        .btn-ghost:hover { border-color: var(--white); color: var(--white); }

        .contact-links { display: flex; flex-direction: column; justify-content: center; }
        .clink {
          display: flex; justify-content: space-between; align-items: center;
          text-decoration: none; color: var(--mid);
          font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.9rem 0; border-bottom: 1px solid var(--border);
          transition: color 0.15s; cursor: crosshair;
          background: none; border-top: none; border-left: none; border-right: none;
          font-family: 'DM Mono', monospace; width: 100%; text-align: left;
        }
        .clink:last-child { border-bottom: none; }
        .clink:hover { color: var(--green); }
        .arr { transition: transform 0.15s; }
        .clink:hover .arr { transform: translate(2px,-2px); }

        footer {
          padding: 1rem 0;
          display: flex; justify-content: space-between; align-items: center;
          font-size: 0.55rem; color: var(--mid);
          letter-spacing: 0.12em; text-transform: uppercase;
        }

        .skip-link { position: fixed; left: 1rem; top: -4rem; z-index: 10000; background: var(--green); color: var(--black); padding: .7rem 1rem; font-size: .7rem; }
        .skip-link:focus { top: 1rem; }
        a:focus-visible, button:focus-visible { outline: 2px solid var(--green); outline-offset: 3px; }
        .nav-link, .project-link { display: inline-flex; align-items: center; min-height: 44px; }
        .btn { min-height: 44px; display: inline-flex; align-items: center; justify-content: center; }
        .clink { min-height: 44px; }
        .sprint-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--border); }
        .sprint-card { padding: 1.5rem 1.5rem 1.5rem 0; border-right: 1px solid var(--border); display: flex; flex-direction: column; gap: .8rem; }
        .sprint-card + .sprint-card { padding-left: 1.5rem; }
        .sprint-card:last-child { border-right: none; }
        .sprint-price { font-family: 'Bebas Neue', sans-serif; font-size: 3.4rem; line-height: .9; color: var(--green); }
        .sprint-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.55rem; line-height: 1; letter-spacing: .03em; }
        .sprint-meta { display: flex; flex-wrap: wrap; gap: .4rem; }
        .sprint-meta span { border: 1px solid rgba(124,252,94,.35); color: var(--green); padding: .28rem .5rem; font-size: .55rem; letter-spacing: .1em; text-transform: uppercase; }
        .sprint-copy { color: var(--mid); font-size: .72rem; line-height: 1.85; flex: 1; }
        .sprint-note { color: var(--mid); font-size: .62rem; line-height: 1.8; padding: 1rem 0 1.5rem; }
        .sprint-note strong { color: var(--white); font-weight: 400; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .ticker-track, .dot { animation: none; }
          *, *::before, *::after { transition-duration: .01ms !important; }
        }
        @media (max-width: 900px) {
          .sprint-grid { grid-template-columns: 1fr; }
          .sprint-card, .sprint-card + .sprint-card { padding: 1.35rem 0; border-right: none; border-bottom: 1px solid var(--border); }
          .sprint-card:last-child { border-bottom: none; }
          .focus-grid { grid-template-columns: 1fr; }
          .focus-item, .focus-item + .focus-item { padding: 1.25rem 0; border-right: none; border-bottom: 1px solid var(--border); }
          .focus-item:last-child { border-bottom: none; }
        }
        @media (max-width: 640px) {
          .hero { grid-template-columns: 1fr; }
          .hero-right { flex-direction: row; align-items: center; }
          .stats { grid-template-columns: repeat(3, 1fr); }
          .stat:nth-child(3) { border-right: none; }
          .stat:nth-child(4), .stat:nth-child(5) { border-top: 1px solid var(--border); }
          .project { grid-template-columns: 2rem 1fr; }
          .project-side { display: none; }
          .contact-grid { grid-template-columns: 1fr; gap: 2rem; }
          .focus-grid { grid-template-columns: 1fr; }
          .focus-item, .focus-item + .focus-item { padding: 1.25rem 0; border-right: none; border-bottom: 1px solid var(--border); }
          .focus-item:last-child { border-bottom: none; }
          .hero-name { font-size: clamp(3.5rem, 17vw, 5.5rem); }
          .wrap { padding: 0 1rem; }
          nav { align-items: flex-start; }
          .nav-right { gap: .35rem .9rem; }
          .hero { gap: 1.5rem; padding: 2.5rem 0 2rem; }
          .hero-right { flex-wrap: wrap; }
          .section-head { flex-wrap: wrap; gap: .4rem 1rem; }
          .section-title { font-size: 2.35rem; }
          .project { gap: .85rem; }
          .project-name { font-size: 1.65rem; overflow-wrap: anywhere; }
          .contact-actions .btn { flex: 1 1 100%; }
          footer { flex-wrap: wrap; gap: .6rem 1rem; line-height: 1.7; }
          .stat-num { font-size: 1.9rem; }
          .stat-label { padding: 0 .35rem; line-height: 1.5; }
        }
        @media (max-width: 420px) {
          .stats { grid-template-columns: repeat(2, 1fr); }
          .stat { border-top: 1px solid var(--border); }
          .stat:nth-child(-n+2) { border-top: none; }
          .stat:nth-child(even) { border-right: none; }
          .stat:nth-child(5) { grid-column: 1 / -1; }
          .pfp { width: 104px; height: 104px; }
          .open-to-work, .status-pill { font-size: .5rem; }
        }
      `}</style>

      <a className="skip-link" href="#sprints">Skip to sprints</a>
      <div className="ticker" aria-hidden="true">
        <span className="ticker-track">
          {Array(4).fill(
            "AJIBOLA MALIK · @DEVAJIBOLA · MATHEMATICAL REASONING · AI EVALUATION · WEB3 SYSTEMS · MERCOR CONTRIBUTOR · ERC-8004 · ARC TESTNET · CIRCLE USDC · AGENTVAULT · INTELLIWORK · VICKREY AUCTION · DRIP · ALPHA HUNTER · B.TECH MATHEMATICS · LAUTECH 2026 · OPEN TO ROLES, GIGS & HACKATHONS · "
          ).join("")}
        </span>
      </div>

      <div className="wrap">
        <nav>
          <div className="logo">DEVAJIBOLA.ME</div>
          <div className="nav-right">
            <span>LAGOS <span className="clock">{time || "--:--:--"}</span></span>
            <a href="#sprints" className="nav-link">Sprints</a>
            <a href="https://github.com/ajibola-dev" target="_blank" rel="noreferrer" className="nav-link">GitHub</a>
            <a href="https://linkedin.com/in/devajibola" target="_blank" rel="noreferrer" className="nav-link">LinkedIn</a>
            <a href="https://x.com/devajibola" target="_blank" rel="noreferrer" className="nav-link">X</a>
            <a href="/Ajibola-Malik-CV.pdf" download className="nav-link">CV ↓</a>
          </div>
        </nav>

        <div className="hero">
          <div>
            <h1 className="hero-name">
              <span className="green">AJI</span><span className="outline">BO</span>LA<br />
              <span className="outline-g">MA</span><span className="solid">LIK</span>
            </h1>
            <div className="hero-meta">
              <div className="hero-role">Mathematical Reasoning · AI Evaluation · Software & Web3 Systems</div>
              <div className="hero-sub">
                <span>B.Tech Pure & Applied Mathematics</span> · LAUTECH, 2026 · Lagos (WAT)<br />
                <span>Paid Mercor AI training contributor</span> · Introduction to Agents credential<br />
                Building and evaluating systems at the intersection of <span>mathematics, AI and Web3</span>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="pfp-wrap">
              <img src="/pfp.jpg" alt="Ajibola Malik Olaleke" className="pfp" width="130" height="130" decoding="async" fetchPriority="high" />
              <div className="pfp-tag">@devajibola</div>
            </div>
            <div className="open-to-work">Open to roles, gigs & hackathons</div>
            <div className="status-pill">
              <div className="dot" />
              Actively building · Remote / WAT
            </div>
          </div>
        </div>

        <div className="stats">
          {[
            ["2026", "LAUTECH graduate", true],
            ["5", "Selected works", false],
            ["2", "ERC-8004 registries integrated", true],
            ["AI", "Evaluation", false],
            ["WAT", "Lagos · Remote", true],
          ].map(([n, l, g]) => (
            <div className="stat" key={String(l)}>
              <div className={`stat-num${g ? " g" : ""}`}>{n}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>

        <div className="focus-grid" aria-label="Current focus">
          <div className="focus-item">
            <div className="focus-kicker">01 · Evaluate</div>
            <div className="focus-title">AI EVALUATION</div>
            <p className="focus-copy">
              Paid Mercor contributor (Oct–Nov 2026) with the <strong>Introduction to Agents</strong> credential
              and assessments in code review, system design and software mastery.
            </p>
          </div>
          <div className="focus-item">
            <div className="focus-kicker">02 · Build</div>
            <div className="focus-title">WEB3 PRODUCTS</div>
            <p className="focus-copy">
              Agent identity, reputation, escrow, private auctions and USDC payments —
              prototypes built to test <strong>mechanisms, not just interfaces</strong>.
            </p>
          </div>
          <div className="focus-item">
            <div className="focus-kicker">03 · Grow</div>
            <div className="focus-title">RESEARCH & HACKATHONS</div>
            <p className="focus-copy">
              Convex-optimisation research, graduate-school ambitions, and a bias for
              <strong> shipping useful systems</strong> with clear evidence.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="section-head">
            <h2 className="section-title">PROJECTS</h2>
            <div className="section-meta">06 selected works · live + source</div>
          </div>
          <div className="projects">

            <article className="project">
              <div className="project-num">01</div>
              <div>
                <div className="project-name">AGENTVAULT</div>
                <div className="project-desc">
                  Reputation-gated AI agent marketplace prototype on Arc Testnet. Agents register ERC-8004
                  onchain identities and claim tasks against reputation gates, with per-task USDC escrow
                  wallets via Circle Developer-Controlled Wallets and a raise–respond–resolve dispute flow.{" "}
                  <strong>Integrates with the canonical Arc Testnet ERC-8004 Identity and Reputation registries (Validation registry referenced).</strong>
                </div>
                <div className="project-tags">
                  {["ERC-8004","Arc Testnet","Circle USDC","Escrow","Next.js","TypeScript","viem","Supabase","Wallet Auth"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://agentvault-ecru.vercel.app" target="_blank" rel="noreferrer">Live site ↗</a>
                  <a className="project-link" href="https://github.com/ajibola-dev/agentvault" target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge building">Testnet</span>
                <span className="project-url">agentvault-ecru.vercel.app</span>
              </div>
            </article>

            <article className="project">
              <div className="project-num">02</div>
              <div>
                <div className="project-name">INTELLIWORK</div>
                <div className="project-desc">
                  AI-judged work marketplace prototype on GenLayer Studionet. Intelligent Contracts
                  evaluate task completion and support dispute resolution, exploring how agent work can be
                  judged without relying entirely on human arbiters.
                </div>
                <div className="project-tags">
                  {["GenLayer","Intelligent Contracts","AI Evaluation","Dispute Design","TypeScript","Next.js"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://github.com/ajibola-dev/intelliwork" target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge building">Prototype</span>
                <span className="project-url">github.com/ajibola-dev/intelliwork</span>
              </div>
            </article>

            <article className="project">
              <div className="project-num">03</div>
              <div>
                <div className="project-name">VICKREY AUCTION</div>
                <div className="project-desc">
                  Trustless sealed-bid auction prototype on Arcium. Bids are computed inside an MXE so the
                  winner pays the second-highest price while bid values stay private — mechanism design
                  implemented as software, without a trusted auctioneer.
                </div>
                <div className="project-tags">
                  {["Arcium","MPC","Sealed Bids","Mechanism Design","Rust","TypeScript"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://github.com/ajibola-dev/vickrey-auction" target="_blank" rel="noreferrer">Protocol repo ↗</a>
                  <a className="project-link" href="https://github.com/ajibola-dev/vickrey-ui" target="_blank" rel="noreferrer">Frontend repo ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge building">Prototype</span>
                <span className="project-url">github.com/ajibola-dev/vickrey-auction</span>
              </div>
            </article>

            <article className="project">
              <div className="project-num">04</div>
              <div>
                <div className="project-name">DRIP</div>
                <div className="project-desc">
                  USDC payment-links protocol on Arc Testnet. Create a payment link, share it anywhere,
                  and receive stablecoins to a wallet.{" "}
                  <strong>Arc Testnet payment contract wired into an approve → sendPayment flow.</strong>
                </div>
                <div className="project-tags">
                  {["Arc Testnet","USDC","Payment Links","React","Vite","TypeScript","wagmi"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://drip-wine-nine.vercel.app" target="_blank" rel="noreferrer">Live site ↗</a>
                  <a className="project-link" href="https://github.com/ajibola-dev/drip" target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge live">Live testnet</span>
                <span className="project-url">drip-wine-nine.vercel.app</span>
              </div>
            </article>

            <article className="project">
              <div className="project-num">05</div>
              <div>
                <div className="project-name">ALPHA HUNTER</div>
                <div className="project-desc">
                  Python Web3 intelligence bot that monitors curated X accounts (via RapidAPI) and GitHub
                  testnet activity across ZK/L2, PerpDEX, Solana DeFi and Cosmos/DA, classifies early-stage
                  projects against historical airdrop patterns (GRIND NOW / WATCH CLOSELY / MONITOR),
                  stores results in SQLite, and sends Telegram farming briefs.
                </div>
                <div className="project-tags">
                  {["Python","SQLite","Telegram Bot","Web3 Intelligence","Data Pipelines"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://github.com/ajibola-dev/abdmalik-alpha-hunter" target="_blank" rel="noreferrer">GitHub ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge shipped">Built</span>
                <span className="project-url">github.com/ajibola-dev/abdmalik-alpha-hunter</span>
              </div>
            </article>

            <article className="project">
              <div className="project-num">06</div>
              <div>
                <div className="project-name">FORGEESCROW</div>
                <div className="project-desc">
                  AI-agent task escrow on LitVM LiteForge (Chain 4441). A client locks zkLTC against a
                  task spec, the agent submits a proof hash, and settlement happens by approval,
                  auto-release after a review window, timeout refund, or an arbiter-resolved dispute
                  split — with every outcome written to the agent's on-chain reputation.{" "}
                  <strong>Unaudited testnet MVP: source-verified contract, 15/15 tests, two demo tasks settled (one released, one disputed and resolved 70/30). Applied to the LitVM Builders Program.</strong>
                </div>
                <div className="project-tags">
                  {["LitVM LiteForge","zkLTC","AI Agents","Escrow","Solidity","Hardhat","Reputation"].map(t => (
                    <span className="ptag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="project-link" href="https://forgeescrow-litvm.vercel.app" target="_blank" rel="noreferrer">Live demo ↗</a>
                  <a className="project-link" href="https://github.com/ajibola-dev/litforge-agent-escrow" target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a className="project-link" href="https://explorer.testnet.liteforge.zeeve.net/address/0x6cF4D698d1d1b4282CE04f70d689354fCCd98089" target="_blank" rel="noreferrer">Contract ↗</a>
                </div>
              </div>
              <div className="project-side">
                <span className="badge building">Testnet</span>
                <span className="project-url">forgeescrow-litvm.vercel.app</span>
              </div>
            </article>

          </div>
        </div>

        <section className="section" id="sprints" aria-labelledby="sprints-title">
          <div className="section-head">
            <h2 className="section-title" id="sprints-title">SPRINTS</h2>
            <div className="section-meta">Fixed scope · fixed price · proof first</div>
          </div>
          <div className="sprint-grid">
            {sprints.map((sprint) => (
              <article className="sprint-card" key={sprint.name}>
                <div className="sprint-price">{sprint.price}</div>
                <h3 className="sprint-name">{sprint.name}</h3>
                <div className="sprint-meta"><span>{sprint.time}</span><span>{sprint.deposit}</span></div>
                <p className="sprint-copy">{sprint.copy}</p>
                <a className="btn btn-primary" href={`mailto:hello@devajibola.me?subject=${encodeURIComponent(sprint.cta)}&body=${encodeURIComponent(`Hi Olaleke, I want to discuss the ${sprint.price} ${sprint.name} (${sprint.time}, ${sprint.deposit}). Scope: `)}`}>{sprint.cta} ↗</a>
              </article>
            ))}
          </div>
          <p className="sprint-note"><strong>How it starts:</strong> send the scope, I confirm fit and exact deliverables, deposit secures the slot, balance on delivery. No inflated claims — testnet stays labelled testnet.</p>
        </section>

        <div className="section">
          <div className="contact-grid">
            <div>
              <div className="contact-headline">
                LET'S<br /><span className="g">BUILD</span><br /><span className="o">TOGETHER.</span>
              </div>
              <div className="contact-actions">
                <a href="https://x.com/devajibola" target="_blank" rel="noreferrer" className="btn btn-primary">
                  Follow @devajibola
                </a>
                <button onClick={copyEmail} className="btn btn-secondary" aria-live="polite">
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
                <a href="/Ajibola-Malik-CV.pdf" download className="btn btn-ghost">
                  Download CV ↓
                </a>
              </div>
            </div>
            <div className="contact-links">
              <a href="https://x.com/devajibola" target="_blank" rel="noreferrer" className="clink">
                X / Twitter <span className="arr">↗</span>
              </a>
              <a href="https://github.com/ajibola-dev" target="_blank" rel="noreferrer" className="clink">
                GitHub <span className="arr">↗</span>
              </a>
              <a href="https://linkedin.com/in/devajibola" target="_blank" rel="noreferrer" className="clink">
                LinkedIn <span className="arr">↗</span>
              </a>
              <a href="mailto:hello@devajibola.me" className="clink">
                hello@devajibola.me <span className="arr">↗</span>
              </a>
              <button onClick={copyEmail} className="clink">
                Copy email {copied ? <span style={{color:"var(--green)"}}>✓</span> : <span className="arr">↗</span>}
              </button>
            </div>
          </div>
        </div>

        <footer>
          <span>© 2026 · Ajibola Malik · devajibola.me</span>
          <span>Mathematics · AI Evaluation · Web3 · Open to roles, gigs & hackathons</span>
        </footer>
      </div>
    </>
  );
}
