import { useState } from "react";
import { INDUSTRIES, ICONS, SERVICES, STEPS, TRAINING, WHY } from "../data";
import type { Service } from "../data";

// Body copy carries one <strong> emphasis; render it without innerHTML.
const Rich = ({ text }: { text: string }) => {
  const parts = text.split(/<strong>(.*?)<\/strong>/);
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</>;
};

const groups = [...new Set(SERVICES.map((s) => s.group))];
const PREVIEW_COUNT = 9;

export const HomeServices = () => (
  <>
    {groups.map((g) => (
      <div className="svc-group" key={g}>
        <h3>{g}</h3>
        <ul>
          {SERVICES.filter((s) => s.group === g).map((s) => (
            <li key={s.id}>
              <a className="svc-row" href={s.link ? `#${s.link}` : `#services/${s.id}`}>
                <span>{s.name}</span>
                <small>{s.short}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </>
);

export const Steps = () => (
  <>
    {STEPS.map(([h, p]) => (
      <li className="step" key={h}>
        <h3>{h}</h3>
        <p>{p}</p>
      </li>
    ))}
  </>
);

export const WhyRows = () => (
  <>
    {WHY.map(([h, p]) => (
      <div className="row-item" key={h}>
        <h3>{h}</h3>
        <p>{p}</p>
      </div>
    ))}
  </>
);

const detailed = SERVICES.filter((s) => !s.link);

const scrollToService = (id: string) => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(`svc-${id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
};

export const ServiceIndex = () => {
  const ordered = groups.filter((g) => detailed.some((s) => s.group === g));
  return (
    <>
      {ordered.map((g) => (
        <div key={g} style={{ display: "contents" }}>
          <div className="lbl">{g}</div>
          {detailed
            .filter((s) => s.group === g)
            .map((s) => (
              <button type="button" key={s.id} data-go={s.id} onClick={() => scrollToService(s.id)}>
                {s.name}
              </button>
            ))}
        </div>
      ))}
      <div className="lbl">People &amp; Training</div>
      <button type="button" onClick={() => (location.hash = "training")}>
        Training &amp; First Aid/CPR
      </button>
    </>
  );
};

const SpecList = ({ items }: { items: string[] }) => {
  const [open, setOpen] = useState(false);
  const visible = open ? items : items.slice(0, PREVIEW_COUNT);
  return (
    <div className="chips spec">
      {visible.map((item) => {
        const [title, code] = item.split("|");
        return (
          <span key={item}>
            <em>{title}</em>
            {code ? <small>{code}</small> : null}
          </span>
        );
      })}
      {items.length > PREVIEW_COUNT ? (
        <button type="button" className="more-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show fewer" : `Show all ${items.length}`}
        </button>
      ) : null}
    </div>
  );
};

const ServiceArticle = ({ s }: { s: Service }) => (
  <article className="svc" id={`svc-${s.id}`}>
    <span className="tag">{s.tag ?? s.group}</span>
    <h2>{s.name}</h2>
    <p className="sub">{s.sub}</p>
    <div className="body">
      {(s.body ?? []).map((b) => (
        <p key={b}>
          <Rich text={b} />
        </p>
      ))}
    </div>
    <div className="list-lbl">{s.lbl}</div>
    {s.items ? <SpecList items={s.items} /> : null}
    {s.progression ? (
      <>
        <div className="list-lbl">We help organizations move from</div>
        <div className="progression">
          <div><small>From</small>Reactive Safety</div>
          <div><small>To</small>Proactive Risk Management</div>
          <div><small>Ultimately</small>Safety as part of normal business operations</div>
        </div>
      </>
    ) : null}
    {s.note ? <p className="note">{s.note}</p> : null}
  </article>
);

export const ServiceList = () => (
  <>
    {detailed.map((s) => (
      <ServiceArticle s={s} key={s.id} />
    ))}
  </>
);

export const TrainingRows = () => (
  <>
    {TRAINING.map(([h, list]) =>
      list ? (
        <div className="tr-row" key={h}>
          <h3>{h}</h3>
          <p>
            {list.map((item, i) => (
              <span key={item}>
                {i > 0 ? <i aria-hidden="true"> / </i> : null}
                {item}
              </span>
            ))}
          </p>
        </div>
      ) : (
        <div className="tr-row custom" key={h}>
          <h3>{h}</h3>
          <div>
            <p>Built around your specific hazards, equipment, policies, or operational needs.</p>
            <a className="btn arrow" href="#contact">Request custom training</a>
          </div>
        </div>
      ),
    )}
  </>
);

export const IndustryList = () => (
  <>
    {INDUSTRIES.map(([h, icon, p]) => (
      <div className="ind" key={h}>
        <div className="ico">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            // Static Lucide path data from data.ts, not user input.
            dangerouslySetInnerHTML={{ __html: ICONS[icon] ?? "" }}
          />
        </div>
        <div>
          <h2>{h}</h2>
          <p>{p}</p>
        </div>
      </div>
    ))}
  </>
);

// Hazard-stripe progress bar; its fill is scrubbed to scroll by useSiteMotion.
export const Procedure = () => (
  <div className="procedure" aria-hidden="true">
    <div className="procedure-fill" />
  </div>
);
