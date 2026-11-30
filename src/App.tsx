import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Founder } from "./pages/Founder";
import { Home } from "./pages/Home";
import { Industries } from "./pages/Industries";
import { Privacy } from "./pages/Privacy";
import { Services } from "./pages/Services";
import { Training } from "./pages/Training";
import { NotFound } from "./pages/NotFound";
import { CtaBand, Footer, Header, MobileBar } from "./components/chrome";
import { useSiteMotion } from "./motion/useSiteMotion";

const PAGES = {
  home: { title: "", Component: Home,
    description: "Occupational health and safety consulting in Fort Lauderdale, Florida: OSHA compliance, risk assessments, safety audits, incident investigations, and employee training in English and Spanish." },
  about: { title: "About", Component: About,
    description: "More than 25 years of safety leadership, compliance, training, and incident investigation experience. How S&H Safety Solutions works with organizations." },
  services: { title: "Services", Component: Services,
    description: "OSHA compliance, risk assessment, safety audits, industrial hygiene, ergonomics, safety management systems, ISO 45001 support, investigations and more." },
  training: { title: "Training", Component: Training,
    description: "Employee and supervisor safety training, including OSHA 10 and 30-Hour, forklift, PPE, hazard communication, and First Aid & CPR, in English and Spanish." },
  industries: { title: "Industries", Component: Industries,
    description: "Safety consulting for manufacturing, construction, warehousing, healthcare, maritime, hospitality, government and commercial operations." },
  founder: { title: "Our Founder", Component: Founder,
    description: "Luis Sanchez, Founder & President of S&H Safety Solutions Inc.: U.S. Army service, M.S. in Occupational Safety & Health, and 25+ years in safety." },
  contact: { title: "Contact", Component: Contact,
    description: "Call (754) 207-1325 or email S&H Safety Solutions Inc. to discuss a safety concern or a complete safety management system." },
  privacy: { title: "Privacy", Component: Privacy,
    description: "How the S&H Safety Solutions website handles information." },
  notfound: { title: "Page not found", Component: NotFound,
    description: "This page isn’t on the S&H Safety Solutions site." },
} as const;

type PageKey = keyof typeof PAGES;

const isPage = (value: string): value is PageKey => value in PAGES;

// Hash routes keep every old link working: #services, and #services/osha for one service.
const readRoute = () => {
  const [page = "", target] = location.hash.slice(1).split("/");
  if (page === "" || page === "main") return { page: "home" as PageKey, target };
  return { page: isPage(page) ? page : ("notfound" as PageKey), target };
};

const setMeta = (selector: string, value: string) => {
  document.querySelector(selector)?.setAttribute("content", value);
};

export const App = () => {
  const [route, setRoute] = useState(readRoute);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useLayoutEffect(() => {
    const { title, description } = PAGES[route.page];
    const fullTitle = title ? `${title} · S&H Safety Solutions` : "S&H Safety Solutions · Occupational Health & Safety Consulting";
    document.title = fullTitle;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    const target = route.target ? document.getElementById(`svc-${route.target}`) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);

  useSiteMotion(mainRef, route.page);
  const { Component } = PAGES[route.page];

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}>
        Skip to content
      </a>
      <Header page={route.page} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <div className="page" key={route.page}>
          <Component />
        </div>
      </main>
      {route.page === "contact" ? null : <CtaBand />}
      <Footer />
      <MobileBar />
    </>
  );
};
