# S&H Safety Solutions · Website

Marketing website for **S&H Safety Solutions**, an occupational health and safety consulting firm that helps organizations prevent injuries, meet OSHA requirements and build safety into everyday operations.

**[View the live site](https://luissan1077.github.io/SHServices.github.io/)**

![S&H Safety Solutions home page](public/docs/home.jpg)

## What I built

- **Positioning and copy structure** that leads with outcomes (protecting people, reducing risk, strengthening safety culture) and moves visitors toward one action: scheduling a consultation.
- **Service pages for each buyer need:** OSHA compliance through incident investigation, employee and supervisor training (OSHA 10-Hour, First Aid and CPR, supervisor leadership), and the industries served.
- **Trust builders:** a seven-step engagement process, guiding principles, the founder's U.S. Army safety background and headline numbers.
- **Contact flow** with click-to-call and email, plus a form that falls back to the visitor's email app if sending fails.
- **Responsive layout** that works on phones, where most local-business traffic comes from.
- **Hazard Walk:** the home hero is a line-drawn worksite explored with a flashlight. Six hazards light up, each naming the S&H services that address it, with a prefilled email button. Fully keyboard-accessible; fully lit for visitors who prefer reduced motion.
- **Built to convert:** every chapter ends in an email action, emails open prefilled with a subject and a short template, and phones get a sticky Call / Email bar.
- **Launch basics:** per-page titles and descriptions, Open Graph and Twitter preview image, favicon set and web manifest, robots.txt, sitemap.xml, and a custom 404 page.
- **Design system** written down in [DESIGN.md](DESIGN.md): the "Field Manual" system: paper, ink and safety orange, numbered chapters, condensed display type.

<img src="public/docs/mobile.jpg" alt="The site on a phone" width="260">

Built as a single hand-written HTML page (no framework) and hosted on GitHub Pages.

## Credits and privacy

- Fonts: Satoshi by the Indian Type Foundry, loaded from Fontshare (ITF Free Font License; disclosed in the privacy notice). Anton and IBM Plex Mono, self-hosted under the SIL Open Font License 1.1 (`public/fonts/OFL.txt`).
- Built with React (MIT), Vite (MIT), Tailwind CSS (MIT) and GSAP (free under GSAP's standard license).
- Icons: Lucide (ISC license).
- No cookies, analytics or forms. The only outside request is the Satoshi font from Fontshare. A privacy notice is at `#privacy`. It's a draft that should be reviewed by a lawyer.

## Development

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml` (Pages source: GitHub Actions).
