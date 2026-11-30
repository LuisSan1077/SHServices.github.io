import { mailto } from "../lib/contact";

export const NotFound = () => (
  <section className="phero">
    <div className="wrap">
      <span className="crumb"><a href="#home">Home</a> / Not found</span>
      <h1 className="h-xl">This page isn’t on the site plan.</h1>
      <p className="lead">The link may be old or mistyped. Everything S&amp;H offers is one click away.</p>
      <div className="actions">
        <a className="btn btn-primary" href="#home">Go to the home page</a>
        <a className="btn btn-line" href="#services">See every service</a>
        <a className="btn btn-line" href={mailto()}>Email us</a>
      </div>
    </div>
  </section>
);
