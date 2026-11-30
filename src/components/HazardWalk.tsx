import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { mailto } from "../lib/contact";

type Hazard = {
  id: string;
  short: string;
  x: number;
  y: number;
  category: string;
  title: string;
  scene: string;
  services: string[];
  topic: string;
  link: string;
};

// Every service named here is one S&H already lists on the Services and Training pages.
const HAZARDS: Hazard[] = [
  { id: "fall", short: "Scaffold edge", x: 248, y: 196, category: "Fall protection", title: "Open scaffold edge", scene: "A work platform at height with a gap in the guardrail.",
    services: ["Competent Person Services", "Construction-Site Inspections", "Fall Protection programs"], topic: "Fall protection", link: "#services/competent" },
  { id: "machine", short: "Machine", x: 540, y: 470, category: "Machine safety", title: "Unguarded machine", scene: "Moving parts within reach while the machine runs.",
    services: ["Machine Guarding Reviews", "Machine Guarding training", "OSHA Compliance"], topic: "Machine guarding", link: "#services/osha" },
  { id: "electric", short: "Live panel", x: 712, y: 322, category: "Electrical safety", title: "Live electrical panel", scene: "A panel open during maintenance with no lock applied.",
    services: ["Lockout/Tagout", "Electrical Safety Observations", "Electrical Safety training"], topic: "Lockout/Tagout", link: "#services/osha" },
  { id: "chemical", short: "Chemical drum", x: 400, y: 568, category: "Hazard communication", title: "Unlabeled chemical drum", scene: "A container with no label and no Safety Data Sheet nearby.",
    services: ["Hazard Communication", "Safety Data Sheets", "Industrial Hygiene"], topic: "Hazard communication", link: "#services/ih" },
  { id: "spill", short: "Spill", x: 610, y: 664, category: "Slips, trips & falls", title: "Spill in a walkway", scene: "A wet floor in a busy aisle with no warning.",
    services: ["Warehouse Inspections", "Slips, Trips & Falls training", "Housekeeping"], topic: "Slips, trips and falls", link: "#services/audits" },
  { id: "lift", short: "Lifting", x: 140, y: 560, category: "Ergonomics", title: "Awkward lift", scene: "A heavy box lifted from the floor with a bent back.",
    services: ["Ergonomic Evaluations", "Material Handling", "Lifting"], topic: "Ergonomics", link: "#services/ergo" },
];

const VIEW_W = 800;
const VIEW_H = 720;
const LIGHT_R = 150;
const FOUND_R = 120;

// Line drawing of a worksite: scaffold, ladder, machine, panel, drums, spill and a worker lifting.
const Site = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 640H800" strokeWidth="2.5" />
    <path d="M0 690H800M0 710H800" strokeWidth="1" opacity=".5" />
    {/* scaffold with a worker and an open edge */}
    <path d="M60 640V210M220 640V210M60 340H220M60 470H220M60 210H220M60 340 220 470M220 340 60 470M60 210 220 340" strokeWidth="3" />
    <path d="M48 210h184M48 340h184M48 470h184" strokeWidth="7" />
    <path d="M60 170V210M120 170V210M60 170h60" strokeWidth="3" />
    <path d="M232 210h44" strokeWidth="3" strokeDasharray="6 9" />
    <circle cx="176" cy="150" r="13" strokeWidth="3" />
    <path d="M163 145q13-18 26 0M176 163v30M176 193l-12 17M176 193l12 17M176 172l-16 10M176 172l18-6" strokeWidth="3" />
    {/* ladder */}
    <path d="M300 640 330 300M336 640 366 300M305 590h33M310 540h33M314 490h33M319 440h33M323 390h33M327 345h33" strokeWidth="3" />
    {/* machine with exposed wheel */}
    <rect x="440" y="440" width="230" height="200" strokeWidth="3" />
    <circle cx="540" cy="470" r="46" strokeWidth="3" />
    <circle cx="540" cy="470" r="9" strokeWidth="3" />
    <path d="M540 424v92M494 470h92M507 437l66 66M573 437l-66 66" strokeWidth="1.6" />
    <rect x="600" y="520" width="50" height="70" strokeWidth="2" />
    <path d="M610 540h30M610 556h30" strokeWidth="2" />
    <path d="M460 600h120" strokeWidth="2" />
    {/* electrical panel, door open */}
    <rect x="690" y="260" width="80" height="130" strokeWidth="3" />
    <path d="M690 260 650 280v130l40-20" strokeWidth="2.4" />
    <path d="M702 282h56M702 304h56M702 326h30" strokeWidth="2" />
    <path d="m742 336-12 20h14l-12 20" strokeWidth="2.4" />
    <path d="M730 390v250" strokeWidth="2" strokeDasharray="2 7" />
    {/* drums */}
    <rect x="370" y="560" width="58" height="80" rx="5" strokeWidth="3" />
    <path d="M370 586h58M370 612h58" strokeWidth="2" />
    <rect x="300" y="574" width="52" height="66" rx="5" strokeWidth="3" opacity=".7" />
    {/* spill */}
    <path d="M520 664c26-12 70-12 98-2 24 8 60 6 78-2-10 14-40 22-70 18-34-4-70 2-106-14Z" strokeWidth="2.5" />
    {/* worker lifting a box */}
    <circle cx="150" cy="512" r="12" strokeWidth="3" />
    <path d="M150 524c-8 22-30 30-46 34M104 558l-14 40M104 558l22 32 6 42M90 598l-6 42" strokeWidth="3" />
    <rect x="132" y="572" width="54" height="44" strokeWidth="3" />
    <path d="M134 546 150 572" strokeWidth="3" />
    {/* forklift silhouette, far right */}
    <path d="M700 640V560h50l20 40v40M700 600h70M780 470v170M780 600h20" strokeWidth="2.4" opacity=".75" />
    <circle cx="716" cy="640" r="12" strokeWidth="2.4" opacity=".75" />
    <circle cx="758" cy="640" r="12" strokeWidth="2.4" opacity=".75" />
  </g>
);

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

export const HazardWalk = () => {
  const reduced = usePrefersReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const target = useRef({ x: 250, y: 300 });
  const [light, setLight] = useState({ x: 250, y: 300 });
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState<Hazard>(HAZARDS[0]!);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<{ left: number; top: number }[]>([]);

  useLayoutEffect(() => {
    const place = () => {
      const svg = svgRef.current;
      const wrap = wrapRef.current;
      const matrix = svg?.getScreenCTM();
      if (!svg || !wrap || !matrix) return;
      const box = wrap.getBoundingClientRect();
      const point = svg.createSVGPoint();
      setSpots(HAZARDS.map((h) => {
        point.x = h.x;
        point.y = h.y;
        const s = point.matrixTransform(matrix);
        return { left: s.x - box.left, top: s.y - box.top };
      }));
    };
    place();
    const observer = new ResizeObserver(place);
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  const discover = useCallback((x: number, y: number) => {
    const hit = HAZARDS.filter((h) => Math.hypot(h.x - x, h.y - y) < FOUND_R);
    if (hit.length === 0) return;
    setFound((prev) => {
      if (hit.every((h) => prev.has(h.id))) return prev;
      const next = new Set(prev);
      hit.forEach((h) => next.add(h.id));
      return next;
    });
  }, []);

  // The light eases toward the pointer instead of snapping to it.
  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const tick = () => {
      setLight((cur) => {
        const dx = target.current.x - cur.x;
        const dy = target.current.y - cur.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return cur;
        return { x: cur.x + dx * 0.18, y: cur.y + dy * 0.18 };
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const toScene = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const point = svg.createSVGPoint();
    point.x = clientX;
    point.y = clientY;
    const matrix = svg.getScreenCTM();
    return matrix ? point.matrixTransform(matrix.inverse()) : null;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = toScene(e.clientX, e.clientY);
    if (!p) return;
    target.current = { x: p.x, y: p.y };
    discover(p.x, p.y);
  };

  const select = (h: Hazard) => {
    setActive(h);
    target.current = { x: h.x, y: h.y };
    if (reduced) setLight({ x: h.x, y: h.y });
    setFound((prev) => new Set(prev).add(h.id));
  };

  const index = HAZARDS.indexOf(active);

  return (
    <div className="walk">
      <div className="walk-top">
        <span className="walk-title">Hazard walk</span>
        <span className="walk-hint" aria-hidden="true">{reduced ? "Pick a hazard below" : "Move the light or pick a hazard"}</span>
        <span className="walk-count" aria-live="polite">Found <b>{reduced ? HAZARDS.length : found.size}</b>/{HAZARDS.length}</span>
      </div>
      <div className="walk-stage" ref={wrapRef} onPointerMove={onPointerMove}>
        <svg ref={svgRef} className="walk-scene" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <radialGradient id="walk-torch">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".62" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="walk-mask">
              <rect width={VIEW_W} height={VIEW_H} fill={reduced ? "#fff" : "#000"} />
              {reduced ? null : <circle cx={light.x} cy={light.y} r={LIGHT_R * 1.6} fill="url(#walk-torch)" />}
            </mask>
          </defs>
          <g stroke="#ffffff5c"><Site /></g>
          <g mask="url(#walk-mask)">
            <circle cx={light.x} cy={light.y} r={LIGHT_R * 1.6} fill="#FFC40026" />
            <g stroke="#F3EFE6"><Site /></g>
          </g>
        </svg>
        <ul className="walk-markers" aria-hidden="true">
          {HAZARDS.map((h, i) => (
            <li key={h.id} style={spots[i] ? { left: spots[i].left, top: spots[i].top } : { visibility: "hidden" }}>
              <button
                type="button"
                tabIndex={-1}
                className={`marker${found.has(h.id) || reduced ? " found" : ""}${active.id === h.id ? " active" : ""}`}
                onClick={() => select(h)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="walk-panel">
        <div className="walk-tabs" role="group" aria-label="Hazards in this worksite">
          {HAZARDS.map((h, i) => (
            <button
              key={h.id}
              type="button"
              className={`walk-tab${found.has(h.id) || reduced ? " found" : ""}`}
              aria-pressed={active.id === h.id}
              onClick={() => select(h)}
            >
              <span className="walk-tab-num">{i + 1}</span>
              <span className="walk-tab-name">{h.short}</span>
            </button>
          ))}
        </div>
        <div className="walk-detail" aria-live="polite">
          <div className="walk-detail-main">
            <p className="walk-card-meta">Hazard {index + 1} of {HAZARDS.length} · {active.category}</p>
            <h2 className="walk-card-title">{active.title}</h2>
            <p className="walk-card-scene">{active.scene}</p>
          </div>
          <div className="walk-detail-side">
            <p className="walk-card-how">How S&amp;H helps</p>
            <ul className="walk-card-list">
              {active.services.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="walk-card-actions">
              <a className="link-strong" href={mailto(`${active.topic} consultation`)}>Email about {active.topic.toLowerCase()}</a>
              <a className="link-quiet" href={active.link}>Details</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
