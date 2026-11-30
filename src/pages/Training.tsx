import { TrainingRows } from "../components/content";

// Copy ported verbatim from the previous site.
export const Training = () => (
  <>

  <section className="phero"><div className="wrap">
    <span className="crumb"><a href="#home">Home</a> / Training</span>
    <h1 className="h-xl">Employee &amp; Supervisor Safety Training</h1>
    <p className="lead">Customized training for employees, supervisors, managers, and leadership teams.</p>
    <p className="lang-note">Trainings offered in English and Spanish.</p>
  </div></section>

  <section>
    <div className="wrap">
      <div className="sec-head">
        <h2 className="h-l">Courses we teach, from OSHA 10&#8209;Hour to supervisor leadership.</h2>
      </div>
      <div className="tr-rows" id="trGrid"><TrainingRows /></div>
    </div>
  </section>

  <section className="alt">
    <div className="wrap split">
      <div style={{display: 'grid', gap: '20px'}}>
        <h2 className="h-l">First Aid &amp; CPR: prepare employees to respond.</h2>
        <p className="lead" style={{fontSize: '18px'}}>Your employees may be the first people on scene when a workplace emergency occurs.</p>
        <p style={{color: 'var(--muted)'}}>Offered in English or Spanish, depending on course and client requirements.</p>
      </div>
      <ul className="checks">
        <li>First Aid</li><li>CPR</li><li>AED Use</li><li>Bleeding Control</li><li>Medical Emergency Response</li><li>Workplace Injury Response</li><li>Emergency Communication</li><li>When to Activate Emergency Medical Services</li>
      </ul>
    </div>
  </section>
  </>
);
