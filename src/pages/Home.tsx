import { HomeServices, Steps, WhyRows } from "../components/content";

// Copy ported verbatim from the previous site.
export const Home = () => (
  <>

  <section className="hero" id="hero">
    <div className="wrap">
      <div className="hero-copy">
        <span className="eyebrow">Occupational Health &amp; Safety Consulting</span>
        <h1 className="h-xl"><span className="ln" style={{color: 'inherit', display: 'block'}}>Protecting People.</span> <span className="ln" style={{color: 'inherit', display: 'block'}}>Reducing Risk.</span> <span>Strengthening Safety Culture.</span></h1>
        <p className="lead">Occupational health and safety consulting that helps organizations prevent injuries, meet OSHA requirements, and build safety into everyday operations.</p>
        <div className="hero-actions">
          <a className="btn arrow" href="#contact">Schedule a consultation</a>
          <a className="btn btn-ghost" href="#services">See every service</a>
        </div>
      </div>
      <aside className="hero-sign" aria-label="Our goal">
        <div className="sign-head">Our Goal
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 5 7v8c0 7 4.6 12 11 14 6.4-2 11-7 11-14V7L16 3z" fill="none" strokeWidth="2.4" strokeLinejoin="round"/><path d="m11 16 3.5 3.5L21 13" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <p className="kicker">Our goal is simple:</p>
        <ul>
          <li>Improve Safety.</li>
          <li>Ensure Compliance.</li>
          <li>Build a Stronger Safety Culture.</li>
        </ul>
      </aside>
    </div>
    <div className="hero-strip">
      <div className="wrap">
        <div className="stat"><b>25+</b><span>Years of safety leadership experience</span></div>
        <div className="stat"><b>5,000+</b><span>Personnel trained during U.S. Army service</span></div>
        <div className="stat"><b>50+</b><span>Worksites audited</span></div>
        <div className="stat"><b>EN / ES</b><span>Training delivered in English or Spanish</span></div>
      </div>
    </div>
  </section>

  <section className="roomy statement">
    <div className="wrap split">
      <div style={{display: 'grid', gap: '20px', alignSelf: 'stretch'}}>
        <h2 className="h-l">Every workplace is different. Your safety program should be too.</h2>
      </div>
      <div className="prose">
        <p>The risks faced by a manufacturing facility are different from those faced by a warehouse, healthcare operation, construction project, hotel, janitorial company, or maritime operation.</p>
        <p>We work with organizations to understand their operations, identify hazards, assess risk, develop practical controls, train employees, strengthen leadership accountability, and improve overall safety performance.</p>
        <p>Effective safety programs must go beyond written policies. Safety must become part of everyday operations, leadership expectations, employee behavior, and organizational decision-making.</p>
      </div>
    </div>
  </section>

  <section className="alt roomy">
    <div className="wrap">
      <div className="sec-head">
        <h2 className="h-l">Find the service that fits the problem in front of you.</h2>
      </div>
      <div className="svc-groups" id="homeSvc"><HomeServices /></div>
    </div>
  </section>

  <section>
    <div className="wrap split">
      <div style={{display: 'grid', gap: '20px'}}>
        <h2 className="h-l">Compliance is the foundation of a safety program, not the final objective.</h2>
        <p className="lead" style={{fontSize: '18px'}}>The systems we build are designed to:</p>
      </div>
      <ul className="checks">
        <li>Prevent workplace injuries</li><li>Identify hazards before incidents occur</li>
        <li>Improve OSHA compliance</li><li>Reduce operational risk</li>
        <li>Strengthen leadership accountability</li><li>Improve employee participation</li>
        <li>Develop effective safety policies</li><li>Improve emergency preparedness</li>
        <li>Investigate incidents</li><li>Identify root causes</li>
        <li>Track corrective actions</li><li>Improve safety performance</li>
        <li>Build sustainable safety cultures</li>
      </ul>
    </div>
  </section>

  <section className="dark roomy">
    <div className="wrap">
      <div className="sec-head">
        <span className="eyebrow">How an engagement runs</span>
        <h2 className="h-l">Seven steps from first walkthrough to lasting improvement.</h2>
      </div>
      <div className="road" aria-hidden="true">
        <div className="road-stage">
          <div className="truck">
            <svg viewBox="0 0 120 64" width="66" height="35" role="img" aria-label="construction truck">
              <g className="t-dust"><circle cx="8" cy="52" r="3"/><circle cx="2" cy="47" r="2.2"/><circle cx="12" cy="44" r="1.8"/></g>
              <rect x="20" y="30" width="46" height="18" rx="2" fill="#E8A42A"/>
              <path d="M20 30 L20 20 Q20 18 22 18 L44 18 Q47 18 49 21 L55 30 Z" fill="#FFB42E"/>
              <rect x="25" y="21" width="16" height="9" rx="1.5" fill="#1B140A" opacity=".82"/>
              <rect x="66" y="22" width="40" height="26" rx="2.5" fill="#FFB42E"/>
              <rect x="70" y="26" width="32" height="7" rx="1" fill="#8A5A12"/>
              <path d="M66 48 h40" stroke="#8A5A12" strokeWidth="2"/>
              <circle className="wheel" cx="40" cy="50" r="9" fill="#17120A"/><circle cx="40" cy="50" r="3.4" fill="#E8A42A"/>
              <circle className="wheel" cx="86" cy="50" r="9" fill="#17120A"/><circle cx="86" cy="50" r="3.4" fill="#E8A42A"/>
              <rect x="106" y="34" width="4" height="8" rx="1" fill="#E8A42A"/>
              <circle className="t-beacon" cx="33" cy="15" r="2.6" fill="#FF8A3C"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="steps" id="homeSteps"><Steps /></div>
    </div>
  </section>

  <section>
    <div className="wrap">
      <div className="split" style={{alignItems: 'start'}}>
        <h2 className="h-l" style={{position: 'sticky', top: '120px'}}>What working with S&amp;H looks like.</h2>
        <div className="rows" id="why"><WhyRows /></div>
      </div>
    </div>
  </section>

  <section className="pull">
    <div className="wrap">
      <blockquote>Safety is more than compliance. It is a leadership responsibility, an operational discipline, and a commitment to protecting people.</blockquote>
      <p className="pull-by"><span>Luis Sanchez, Founder &amp; President · 20+ years U.S. Army · M.S. Occupational Safety &amp; Health</span><a className="text-link" href="#founder">Read Luis’s background →</a></p>
    </div>
  </section>
  </>
);
