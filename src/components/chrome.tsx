import { useEffect, useRef, useState } from "react";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/contact";

const NAV = [
  ["services", "Services"], ["training", "Training"], ["industries", "Industries"],
  ["about", "About"], ["founder", "Our Founder"], ["contact", "Contact"],
] as const;

const TUCK_AFTER_PX = 360;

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

const Logo = ({ sub = "Safety Solutions" }: { sub?: string }) => (
  <>
    <span className="logo-mark">S&amp;H</span>
    <span className="logo-word">{sub}</span>
  </>
);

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
    <header className={`masthead${tucked && !open ? " tucked" : ""}`}>
      <div className="frame masthead-row">
        <a className="logo" href="#home" aria-label="S&amp;H Safety Solutions, home">
          <Logo />
        </a>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main">
          <ol>
            {NAV.map(([key, label], i) => (
              <li key={key}>
                <a href={`#${key}`} aria-current={page === key ? "page" : undefined}>
                  <span className="nav-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
          <div className="nav-contact">
            <a className="btn btn-primary" href={mailto()}>Email us</a>
            <a className="btn btn-line" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
          </div>
        </nav>
        <div className="masthead-actions">
          <a className="phone-link" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a className="btn btn-primary btn-sm" href={mailto()}>Email us</a>
          <button ref={buttonRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
};

export const CtaBand = () => (
  <aside className="final" id="ctaBand" aria-labelledby="final-title">
    <div className="frame final-grid">
      <div>
        <p className="label label-dark">Next step</p>
        <h2 id="final-title" className="display-l">Improve Safety. Ensure Compliance. Build a Stronger Safety Culture.</h2>
        <p className="final-lead">More than 25 years of experience. Practical safety solutions for today’s workplace.</p>
      </div>
      <div className="final-box">
        <p className="final-box-title">Schedule a consultation</p>
        <p className="final-box-hint">The email opens ready to send. Just fill in:</p>
        <ul className="final-box-list">
          <li>Your company and location</li>
          <li>What you need help with</li>
          <li>The best number to reach you</li>
        </ul>
        <a className="btn btn-primary btn-wide" href={mailto()}>Email for a consultation</a>
        <a className="btn btn-line-dark btn-wide" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
      </div>
    </div>
  </aside>
);

export const Footer = () => (
  <footer className="foot">
    <div className="frame">
      <div className="foot-grid">
        <div className="foot-brand">
          <a className="logo logo-dark" href="#home"><Logo sub="Safety Solutions Inc." /></a>
          <p className="foot-tag">Protecting People. Reducing Risk. <span>Strengthening Safety Culture.</span></p>
          <p className="foot-meta">Occupational Health &amp; Safety · Fort Lauderdale, Florida</p>
        </div>
        <div>
          <h2 className="foot-h">Company</h2>
          <a href="#about">About Us</a><a href="#founder">Our Founder</a><a href="#industries">Industries</a><a href="#contact">Contact</a>
        </div>
        <div>
          <h2 className="foot-h">Services</h2>
          <a href="#services/osha">OSHA Compliance</a><a href="#services/risk">Risk Assessment</a><a href="#services/audits">Safety Audits</a><a href="#training">Training &amp; First Aid/CPR</a><a href="#services/incident">Incident Investigations</a>
        </div>
        <div>
          <h2 className="foot-h">Contact</h2>
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a href={mailto()} className="foot-email">{EMAIL}</a>
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} S&amp;H Safety Solutions Inc. All rights reserved.</span>
        <span>Training available in English and Spanish · <a href="#privacy">Privacy notice</a></span>
      </div>
    </div>
  </footer>
);

// Thumb-reach actions on phones (Fitts's law); hidden on larger screens.
export const MobileBar = () => (
  <nav className="mobile-bar" aria-label="Quick contact">
    <a className="mobile-bar-call" href={PHONE_HREF}>Call</a>
    <a className="mobile-bar-email" href={mailto()}>Email us</a>
  </nav>
);
