import { HazardWalk } from "../components/HazardWalk";
import { HomeServices, Procedure, Steps, WhyRows } from "../components/content";
import { PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/contact";

const COMPLIANCE_GOALS = [
  "Prevent workplace injuries", "Identify hazards before incidents occur", "Improve OSHA compliance", "Reduce operational risk",
  "Strengthen leadership accountability", "Improve employee participation", "Develop effective safety policies",
  "Improve emergency preparedness", "Investigate incidents", "Identify root causes", "Track corrective actions",
  "Improve safety performance", "Build sustainable safety cultures",
];

export const Home = () => (
  <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="label"><span className="caution" aria-hidden="true" />Occupational Health &amp; Safety Consulting</p>
        <h1 id="hero-title" className="display-xl">
          <span className="line">Protecting People.</span>
          <span className="line">Reducing Risk.</span>
          <span className="line accent">Strengthening Safety Culture.</span>
        </h1>
        <p className="lead">Occupational health and safety consulting that helps organizations prevent injuries, meet OSHA requirements, and build safety into everyday operations.</p>
        <div className="actions">
          <a className="btn btn-primary" href={mailto()}>Email for a consultation</a>
          <a className="btn btn-line" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
        </div>
        <p className="hero-more"><a className="link-strong" href="#services">See every service</a></p>
        <dl className="proof">
          <div><dt>Years of safety leadership experience</dt><dd>25+</dd></div>
          <div><dt>Personnel trained during U.S. Army service</dt><dd>5,000+</dd></div>
          <div><dt>Worksites audited</dt><dd>50+</dd></div>
          <div><dt>Training delivered in English or Spanish</dt><dd>EN / ES</dd></div>
        </dl>
      </div>
      <div className="hero-scene">
        <HazardWalk />
      </div>
    </section>

    <section className="goal-strip" aria-label="Our goal">
      <div className="frame goal-row">
        <p className="label">Our Goal</p>
        <p className="goal-lead">Our goal is simple:</p>
        <ul className="goal-list">
          <li>Improve Safety.</li>
          <li>Ensure Compliance.</li>
          <li>Build a Stronger Safety Culture.</li>
        </ul>
      </div>
    </section>

    <section className="chapter statement" aria-labelledby="ch1">
      <div className="frame">
        <header className="chapter-head"><span className="chapter-num">01</span><span className="chapter-name">Approach</span></header>
        <div className="two-col">
          <h2 id="ch1" className="display-l">Every workplace is different. Your safety program should be too.</h2>
          <div className="prose">
            <p>The risks faced by a manufacturing facility are different from those faced by a warehouse, healthcare operation, construction project, hotel, janitorial company, or maritime operation.</p>
            <p>We work with organizations to understand their operations, identify hazards, assess risk, develop practical controls, train employees, strengthen leadership accountability, and improve overall safety performance.</p>
            <p>Effective safety programs must go beyond written policies. Safety must become part of everyday operations, leadership expectations, employee behavior, and organizational decision-making.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="chapter chapter-alt" aria-labelledby="ch2">
      <div className="frame">
        <header className="chapter-head"><span className="chapter-num">02</span><span className="chapter-name">Services</span></header>
        <div className="chapter-title-row">
          <h2 id="ch2" className="display-l">Find the service that fits the problem in front of you.</h2>
          <a className="link-strong" href="#services">See every service</a>
        </div>
        <div className="svc-groups"><HomeServices /></div>
      </div>
    </section>

    <section className="chapter" aria-labelledby="ch3">
      <div className="frame">
        <header className="chapter-head"><span className="chapter-num">03</span><span className="chapter-name">Compliance</span></header>
        <div className="two-col">
          <div className="stack">
            <h2 id="ch3" className="display-l">Compliance is the foundation of a safety program, not the final objective.</h2>
            <p className="lead">The systems we build are designed to:</p>
          </div>
          <ul className="checklist">
            {COMPLIANCE_GOALS.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="chapter chapter-dark" aria-labelledby="ch4">
      <div className="frame">
        <header className="chapter-head"><span className="chapter-num">04</span><span className="chapter-name">How an engagement runs</span></header>
        <h2 id="ch4" className="display-l">Seven steps from first walkthrough to lasting improvement.</h2>
        <Procedure />
        <ol className="steps"><Steps /></ol>
      </div>
    </section>

    <section className="chapter" aria-labelledby="ch5">
      <div className="frame">
        <header className="chapter-head"><span className="chapter-num">05</span><span className="chapter-name">Why S&amp;H</span></header>
        <div className="two-col">
          <h2 id="ch5" className="display-l sticky-title">What working with S&amp;H looks like.</h2>
          <div className="rows"><WhyRows /></div>
        </div>
      </div>
    </section>

    <section className="quote" aria-label="From the founder">
      <div className="frame">
        <blockquote>Safety is more than compliance. It is a leadership responsibility, an operational discipline, and a commitment to protecting people.</blockquote>
        <p className="quote-by">
          <span>Luis Sanchez, Founder &amp; President · 20+ years U.S. Army · M.S. Occupational Safety &amp; Health</span>
          <a className="link-strong" href="#founder">Read Luis’s background</a>
        </p>
      </div>
    </section>
  </>
);
