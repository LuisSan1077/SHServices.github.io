import { useEffect, useRef, useState } from "react";

const NAV = [
  ["home", "Home"], ["about", "About"], ["services", "Services"], ["training", "Training"],
  ["industries", "Industries"], ["founder", "Our Founder"],
] as const;

const TUCK_AFTER_PX = 320;

// Header tucks away while scrolling down and returns on scroll up (Apple-style).
const useTucked = () => {
  const [tucked, setTucked] = useState(false);
  const last = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = scrollY;
      setTucked(y > TUCK_AFTER_PX && y > last.current);
      last.current = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return tucked;
};

export const Header = ({ page }: { page: string }) => {
  const [open, setOpen] = useState(false);
  const tucked = useTucked();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [page]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`top${tucked && !open ? " tucked" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#home" aria-label="S&amp;H Safety Solutions home">
          <span className="mark">S&amp;H</span>
          <span className="brand-name">S&amp;H Safety Solutions<small>Occupational Health &amp; Safety</small></span>
        </a>
        <button ref={buttonRef} className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main">
          {NAV.map(([key, label]) => (
            <a key={key} href={`#${key}`} aria-current={page === key ? "page" : undefined}>{label}</a>
          ))}
          <a href="#contact" className="cta-link" aria-current={page === "contact" ? "page" : undefined}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
};

export const CtaBand = () => (
  <aside className="cta-band" id="ctaBand" aria-label="Schedule a consultation">
    <div className="wrap">
      <div>
        <h2>Improve Safety. Ensure Compliance. Build a Stronger Safety Culture.</h2>
        <p>More than 25 years of experience. Practical safety solutions for today’s workplace.</p>
      </div>
      <a className="btn arrow" href="#contact">Schedule a consultation</a>
    </div>
  </aside>
);

export const Footer = () => (
  <footer>
    <div className="wrap">
      <div className="foot-top">
        <div>
          <a className="brand" href="#home"><span className="mark">S&amp;H</span><span className="brand-name">S&amp;H Safety Solutions Inc.<small>Occupational Health &amp; Safety</small></span></a>
          <p className="foot-tag">Protecting People. Reducing Risk. <span>Strengthening Safety Culture.</span></p>
        </div>
        <div>
          <h2 className="foot-h">Company</h2>
          <a href="#about">About Us</a><a href="#founder">Our Founder</a><a href="#industries">Industries</a><a href="#contact">Contact</a>
        </div>
        <div>
          <h2 className="foot-h">Services</h2>
          <a href="#services/osha">OSHA Compliance</a><a href="#services/risk">Risk Assessment</a><a href="#services/audits">Safety Audits</a><a href="#training">Training &amp; First Aid/CPR</a><a href="#services/incident">Incident Investigations</a>
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} S&amp;H Safety Solutions Inc. All rights reserved.</span>
        <span>Training available in English and Spanish · <a href="#privacy" style={{ color: "inherit" }}>Privacy notice</a></span>
      </div>
    </div>
  </footer>
);
