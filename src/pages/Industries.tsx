import { IndustryList } from "../components/content";

// Copy ported verbatim from the previous site.
export const Industries = () => (
  <>

  <section className="phero"><div className="wrap">
    <span className="crumb"><a href="#home">Home</a> / Industries We Serve</span>
    <h1 className="h-xl">Industries we serve.</h1>
    <p className="lead">The hazards we know best in each working environment.</p>
  </div></section>
  <section>
    <div className="wrap">
      <div className="ind-grid" id="indGrid"><IndustryList /></div>
      <p style={{marginTop: '36px', color: 'var(--muted)'}}>We also support <strong style={{color: 'var(--ink)'}}>government facilities</strong> and <strong style={{color: 'var(--ink)'}}>commercial operations</strong>.</p>
    </div>
  </section>
  </>
);
