import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE_OUT = "power3.out";
const EASE_EXPO = "expo.out";
const REVEAL_Y = 28;
const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const REVEAL_SELECTOR = [
  ".sec-head", ".prose>p", ".svc-group", ".row-item", ".tr-row", ".ind", ".svc", ".figs>div", ".creds>div",
  ".phil>div", ".checks li", ".dash-list li", ".contact-card", ".pull blockquote", ".pull-by",
  ".cta-band .wrap>*", ".progression", ".split .h-l", ".split .h-m", ".split>div>.lead",
].join(",");

const countUp = (el: HTMLElement) => {
  const match = el.textContent?.trim().match(/^([\d,]+)(\+?)$/);
  if (!match?.[1]) return;
  const end = Number(match[1].replace(/,/g, ""));
  const suffix = match[2] ?? "";
  const label = el.textContent ?? "";
  el.setAttribute("aria-label", label);
  const counter = { n: 0 };
  gsap.to(counter, {
    n: end, duration: 1.6, ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 90%", once: true },
    onUpdate: () => { el.textContent = Math.round(counter.n).toLocaleString("en-US") + suffix; },
    onComplete: () => { el.textContent = label; },
  });
};

const heroIntro = (hero: HTMLElement) => {
  const title = hero.querySelector<HTMLElement>(".h-xl");
  if (!title) return;
  const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "split-line", aria: "auto" });
  const tl = gsap.timeline({ defaults: { ease: EASE_EXPO } });
  tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.09 })
    .from(hero.querySelectorAll(".eyebrow,.crumb"), { autoAlpha: 0, y: 12, duration: 0.8 }, 0.1)
    .from(hero.querySelectorAll(".lead,.lang-note,.hero-actions"), { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.08 }, 0.45)
    .from(hero.querySelectorAll(".hero-sign"), { autoAlpha: 0, x: 24, duration: 1 }, 0.6)
    .from(hero.querySelectorAll(".stat"), { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.07 }, 0.7);

  // Cinematic exit: copy drifts up and fades as the terrain flattens.
  const copy = hero.querySelector(".hero-copy");
  if (copy) {
    gsap.to(copy, {
      yPercent: -18, autoAlpha: 0.15, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
  }
};

const statementScrub = (root: HTMLElement) => {
  const heading = root.querySelector<HTMLElement>(".statement h2");
  if (!heading) return;
  const split = SplitText.create(heading, { type: "words", aria: "auto" });
  gsap.fromTo(split.words, { opacity: 0.16 }, {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: heading, start: "top 82%", end: "bottom 38%", scrub: 0.6 },
  });
};

const stepsTrack = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>(".road").forEach((road) => {
    const section = road.closest("section");
    if (!section) return;
    const steps = Array.from(section.querySelectorAll<HTMLElement>(".step"));
    const light = (p: number) => {
      road.style.setProperty("--p", p.toFixed(4));
      steps.forEach((s, i) => s.classList.toggle("on", p >= (i + 0.35) / steps.length || p > 0.995));
    };
    light(0);
    ScrollTrigger.create({
      trigger: section, start: "top 70%", end: "bottom 60%", scrub: 0.8,
      onUpdate: (self) => {
        light(self.progress);
        road.classList.toggle("moving", Math.abs(self.getVelocity()) > 20);
      },
      onScrubComplete: () => road.classList.remove("moving"),
    });
  });
};

const reveals = (root: HTMLElement) => {
  const items = gsap.utils.toArray<HTMLElement>(REVEAL_SELECTOR, root);
  gsap.set(items, { autoAlpha: 0, y: REVEAL_Y });
  ScrollTrigger.batch(items, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.06, overwrite: true }),
  });
  root.querySelectorAll(".checks").forEach((list) => {
    ScrollTrigger.create({ trigger: list, start: "top 80%", once: true, onEnter: () => {
      list.querySelectorAll("li").forEach((li, i) => window.setTimeout(() => li.classList.add("in"), i * 70));
    } });
  });
};

// One motion system per page render; useGSAP reverts everything when the page changes.
export const useSiteMotion = (scope: RefObject<HTMLElement | null>, page: string) => {
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const hero = root.querySelector<HTMLElement>(".hero,.phero");
      if (hero) heroIntro(hero);
      statementScrub(root);
      stepsTrack(root);
      reveals(root);
      root.querySelectorAll<HTMLElement>(".stat b,.figs b").forEach(countUp);
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      root.querySelectorAll(".step").forEach((s) => s.classList.add("on"));
      root.querySelectorAll<HTMLElement>(".road").forEach((r) => r.style.setProperty("--p", "1"));
      root.querySelectorAll(".checks").forEach((c) => c.classList.add("static"));
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope, dependencies: [page], revertOnUpdate: true });
};
