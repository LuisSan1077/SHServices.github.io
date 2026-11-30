import { ServiceIndex, ServiceList } from "../components/content";

// Copy ported verbatim from the previous site.
export const Services = () => (
  <>

  <section className="phero"><div className="wrap">
    <span className="crumb"><a href="#home">Home</a> / Services</span>
    <h1 className="h-xl">Safety services, from OSHA compliance to incident investigation.</h1>
    <p className="lead">Consulting, written programs, and on-site support for organizations of every size.</p>
  </div></section>
  <section>
    <div className="wrap svc-layout">
      <nav className="svc-index" id="svcIndex" aria-label="Services"><ServiceIndex /></nav>
      <div className="svc-list" id="svcList"><ServiceList /></div>
    </div>
  </section>
  </>
);
