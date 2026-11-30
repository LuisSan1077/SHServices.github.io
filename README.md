# S&H Safety Solutions · Website

Website for **S&H Safety Solutions Inc.**, an occupational health and safety consulting firm in Fort Lauderdale, Florida, led by Luis Sanchez. The site has one goal: get visitors to request a consultation.

**[View the live site](https://luissan1077.github.io/SHServices.github.io/)**

## What's on it

- **One-screen home page:** headline, two buttons, a "days without a lost-time injury" safety sign that flips up to 365, and a credentials row, over a faint blueprint background that drifts slowly.
- **Services, starting from the problem:** visitors pick their situation (an OSHA citation, an incident, training needs and so on) and see the matching services, with details and an Add button for each.
- **About as a jobsite ID badge:** Luis's credentials on a hanging badge, next to his background, education, approach and industries.
- **Contact:** a short form that writes the consultation email for the visitor, including the situation and services they picked. Luis's email address isn't shown on the page.
- **Launch basics:** page titles and descriptions per view, link-preview image, favicons, web manifest, robots.txt, sitemap.xml, a 404 page, and privacy, terms and accessibility pages (the legal pages are drafts for a lawyer to review).
- **Accessibility:** keyboard navigation, visible focus, a skip link, WCAG AA contrast, and all motion turned off for visitors who prefer reduced motion.

## How it's built

Plain static files, no build step: `index.html` holds the whole site (styles, script and two embedded fonts), and the pages switch by link (`#services`, `#about`, `#contact`, `#privacy`, `#terms`, `#accessibility`).

Pushing to `main` publishes the site through `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).

## Credits and licenses

- **Satoshi** by the Indian Type Foundry, loaded from [Fontshare](https://www.fontshare.com) under the ITF Free Font License. This is the site's only outside request, and it's disclosed in the privacy policy.
- **Inter** (fallback text font) and **Archivo Black** (safety sign and logo), embedded in the page under the SIL Open Font License 1.1 (`licenses/OFL.txt`).
- Icons and blueprint drawings are original to this site.
- No cookies, analytics or tracking.
