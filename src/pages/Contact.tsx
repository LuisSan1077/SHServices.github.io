import { CopyEmail } from "../components/CopyEmail";

// Copy ported verbatim from the previous site.
export const Contact = () => (
  <>

  <section className="phero"><div className="wrap">
    <span className="crumb"><a href="#home">Home</a> / Contact Us</span>
    <h1 className="h-xl">Let’s improve safety together.</h1>
    <p className="lead">Tell us about a specific safety concern, or a complete safety management system you want to build.</p>
  </div></section>
  <section>
    <div className="wrap split">
      <div style={{display: 'grid', gap: '20px'}}>
        <h2 className="h-m">What we can help with</h2>
        <ul className="dash-list"><li>Occupational Health &amp; Safety Consulting</li><li>OSHA Compliance</li><li>Workplace Safety Assessments</li><li>Risk Assessments</li><li>Employee Training</li><li>Supervisor Training</li><li>Safety Manuals</li><li>Standard Operating Procedures</li><li>Incident Investigations</li><li>Root Cause Analysis</li><li>Emergency Planning</li><li>Industrial Hygiene</li><li>Ergonomic Evaluations</li><li>ISO 45001 Support</li><li>OSHA Citation Support</li><li>Safety Culture Improvement</li><li>Ongoing Safety Management Support</li></ul>
      </div>
      <div className="contact-card">
        <div className="head"><h3>S&amp;H Safety Solutions Inc.</h3><p>Protecting People. Reducing Risk. Strengthening Safety Culture.</p></div>
        <div className="contact-actions"><a className="btn arrow" href="tel:+17542071325">Call (754) 207-1325</a><CopyEmail email="Lsanchez@shsafetysolutions.com" /></div>
        <div className="row"><span className="k">Phone</span><a className="v contact-val" href="tel:+17542071325">(754)&nbsp;207-1325</a></div>
        <div className="row"><span className="k">Email</span><a className="v contact-val" href="mailto:Lsanchez@shsafetysolutions.com">Lsanchez@shsafetysolutions.com</a></div>
        <div className="row"><span className="k">Service area</span><span className="v">Fort Lauderdale, Florida</span></div>
        <div className="row"><span className="k">Languages</span><span className="v">English · Español</span></div>
      </div>
    </div>
  </section>
  </>
);
