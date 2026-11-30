import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Founder } from "./pages/Founder";
import { Home } from "./pages/Home";
import { Industries } from "./pages/Industries";
import { Privacy } from "./pages/Privacy";
import { Services } from "./pages/Services";
import { Training } from "./pages/Training";
import { CtaBand, Footer, Header } from "./components/chrome";
import { Terrain } from "./motion/terrain";
import { useSiteMotion } from "./motion/useSiteMotion";

const PAGES = {
  home: { title: "", Component: Home },
  about: { title: "About", Component: About },
  services: { title: "Services", Component: Services },
  training: { title: "Training", Component: Training },
  industries: { title: "Industries", Component: Industries },
  founder: { title: "Our Founder", Component: Founder },
  contact: { title: "Contact", Component: Contact },
  privacy: { title: "Privacy", Component: Privacy },
} as const;

type PageKey = keyof typeof PAGES;

const isPage = (value: string): value is PageKey => value in PAGES;

// Hash routes keep every old link working: #services, and #services/osha for one service.
const readRoute = () => {
  const [page = "", target] = location.hash.slice(1).split("/");
  return { page: isPage(page) ? page : ("home" as PageKey), target };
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
    const { title } = PAGES[route.page];
    document.title = title ? `${title} · S&H Safety Solutions` : "S&H Safety Solutions";
    const target = route.target ? document.getElementById(`svc-${route.target}`) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    Terrain.mount(mainRef.current?.querySelector<HTMLElement>(".hero,.phero") ?? null);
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
    </>
  );
};
