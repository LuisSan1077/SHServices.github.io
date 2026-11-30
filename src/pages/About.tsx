import { Steps } from "../components/content";

// Copy ported verbatim from the previous site.
export const About = () => (
  <>

  <section className="phero"><div className="wrap">
    <span className="crumb"><a href="#home">Home</a> / About Us</span>
    <h1 className="h-xl">Experience that goes beyond compliance.</h1>
    <p className="lead">More than 25 years of safety leadership, compliance, training, and incident investigation experience.</p>
  </div></section>

  <section>
    <div className="wrap split">
      <div className="prose">
        <p>S&amp;H Safety Solutions Inc. provides professional Occupational Health &amp; Safety consulting services supported by more than 25 years of experience.</p>
        <p>Our professional experience includes leading multi-site environmental health and safety programs, conducting workplace audits, implementing injury-prevention initiatives, developing training programs, investigating workplace incidents, performing Root Cause Analyses, and working with leadership teams to strengthen safety performance.</p>
        <p>Our approach combines practical field experience, regulatory knowledge, leadership, employee training, risk management, and continuous improvement.</p>
      </div>
      <div style={{display: 'grid', gap: '18px'}}>
        <h2 className="h-m">Our experience spans</h2>
        <ul className="checks">
          <li>Manufacturing</li><li>Construction</li><li>Warehousing &amp; Distribution</li><li>Healthcare</li><li>Maritime</li><li>Janitorial &amp; Environmental Services</li><li>Retail</li><li>Hospitality</li><li>Government Facilities</li><li>Commercial Operations</li>
        </ul>
      </div>
    </div>
  </section>

  <section className="alt">
    <div className="wrap split">
      <div style={{display: 'grid', gap: '20px'}}>
        <span className="eyebrow">Our Mission</span>
        <h2 className="h-l">Help organizations build safety into the way they operate.</h2>
        <p className="lead" style={{fontSize: '18px'}}>Our mission is to help organizations protect employees, reduce workplace risk, improve regulatory compliance, and develop sustainable Occupational Health &amp; Safety Management Systems.</p>
      </div>
      <div style={{display: 'grid', gap: '18px'}}>
        <h3 className="h-m">We accomplish this through</h3>
        <ul className="checks">
          <li>Hazard identification</li><li>Risk assessment</li><li>Employee education</li><li>Leadership engagement</li><li>Regulatory compliance</li><li>Safety audits</li><li>Incident investigation</li><li>Root Cause Analysis</li><li>Program development</li><li>Emergency preparedness</li><li>Corrective action</li><li>Continuous improvement</li>
        </ul>
      </div>
    </div>
  </section>

  <section className="dark">
    <div className="wrap">
      <div className="sec-head">
        <span className="eyebrow">Our Approach</span>
        <h2 className="h-l">Identify. Assess. Control. Train. Implement. Measure. Improve.</h2>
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
      <div className="steps" id="aboutSteps"><Steps /></div>
    </div>
  </section>

  <section>
    <div className="wrap">
      <div className="sec-head">
        <h2 className="h-l">Three beliefs behind every engagement.</h2>
      </div>
      <div className="phil rows-3">
        <div>
          <h3>Safety is a leadership responsibility</h3>
          <p>Strong safety cultures begin with leadership. Managers and supervisors influence workplace safety through the expectations they establish, the hazards they correct, the behaviors they reinforce, and the accountability they maintain.</p>
          <p>Safety cannot be delegated entirely to a safety department. Leaders must understand their role in protecting employees and managing risk.</p>
        </div>
        <div>
          <h3>Safety must be proactive</h3>
          <p>Organizations should not wait for an accident to discover a hazard. Our approach emphasizes:</p>
          <div className="chips"><span>Hazard recognition</span><span>Risk assessment</span><span>Workplace inspections</span><span>Employee observations</span><span>Near-miss reporting</span><span>Corrective action</span><span>Training</span><span>Supervisor accountability</span><span>Incident prevention</span><span>Continuous improvement</span></div>
        </div>
        <div>
          <h3>Employees are part of the solution</h3>
          <p>Employees performing the work often have valuable knowledge about workplace hazards.</p>
          <p>Effective safety programs encourage employees to identify hazards, communicate concerns, participate in safety discussions, and contribute to workplace improvements.</p>
        </div>
      </div>
    </div>
  </section>

  </>
);
