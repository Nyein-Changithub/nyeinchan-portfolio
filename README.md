# Nyein Chan Aung - Developer Portfolio

Vue 3 + TypeScript + Vite + Tailwind CSS static portfolio for PHP / Laravel / Vue.js roles. No API keys, backend, database, or message storage is required.

## Development and validation

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

## Content and architecture

- `src/data/portfolio.ts`: profile, proof bar, engineering evidence, grouped skills, anonymized experience, and projects.
- `src/types/portfolio.ts`: Professional Contribution, Independent Portfolio Project, and Planned Technical Experiment content types.
- `src/composables/projectFilters.ts`: URL filter normalization and publication boundaries.
- `src/views/`: homepage, filterable work archive, direct case studies, and not-found recovery.
- `src/components/`: reusable navigation, concise cards, filters, contact composer, and CV links.
- `src/style.css`: Tailwind entry, design tokens, responsive layouts, focus states, and reduced-motion support.
- `tests/`: project publication/confidentiality checks, direct page rendering, filters, CV assets, internal links, and fragment targets.

Homepage order: hero and CTAs, proof bar, up to three professional contributions, engineering evidence, grouped skills, experience, contact. Healthcare, transport, and hotel API contributions are featured. All six case studies remain available in Work, including e-commerce, sales integration, and the independent Vue.js portfolio. The old planned experiment route renders not-found recovery; unbuilt work is not listed or featured.

`publicProjects` is shared by the archive, case-study lookup, and next-project navigation. Drafts and planned entries are excluded. Categories distinguish backend, frontend, mobile, and integration work. Project labels identify provenance rather than imply sole ownership.

## Public content rules

Professional contributions are anonymized throughout titles, copy, data, employment entries, and downloadable CV. No client/product names, product references, private URLs, source code, company screenshots, credentials, customer data, or metrics are published. Every professional card and case study carries the contribution disclaimer. Original source documents outside `public/` are not copied into the static build.

Professional claims stay within the supplied CV. Vue.js evidence comes from this independent portfolio, not company production work. Portfolio Vitest checks do not imply automated backend testing experience. Docker production experience is not claimed. The original professional job title is retained in experience; the headline describes the target full-stack positioning. Dates remain as reported in the CV, with no invented freelance dates or years-of-experience claim.

## Public CV

`public/cv/nyein-chan-aung-cv.pdf` is a separate anonymized public version derived from the authorized source CV, with independent portfolio evidence labeled separately. The original source file remains unchanged and outside the build. The public version omits detailed home address, phone numbers, company/client identities, and project-specific provider references.

`vite.config.ts` detects the preferred public filename at startup/build time, or a single other PDF. View CV and Download CV point directly to the real file. If no PDF exists, Request CV links to contact. Multiple PDFs without the preferred filename keep the request fallback. Restart Vite after adding or replacing files; rebuild/redeploy to publish updates.

## Future independent demo

No unimplemented project, placeholder link, or demo credential is shown. When an independent Laravel + Vue.js project actually exists, add an evidence-backed entry with `type: 'independent'`, `published: true`, verified public URLs, and a truthful status. Add demo/API documentation/sandbox access only when available; use synthetic data. A new demo CTA must resolve to a working public destination. Do not mark a planned experiment as published or professional work.

## Contact and accessibility

The form validates locally and opens a mail draft; the visitor reviews and sends it in their email app or Gmail. No email is submitted by the site. Copy-address and copy-draft fallbacks remain available. Clipboard failure provides manual-copy instructions. Gmail receives draft fields only when explicitly opened.

The site includes semantic headings, navigation labels, form labels, skip navigation, visible focus states, live feedback, locally bundled fonts, and reduced-motion handling. Browser checks are still required for keyboard interactions, contrast, responsive rendering, overflow, and console errors; server-render tests cannot prove those behaviors.

## Deployment and manual review

Vercel settings: Vite preset, `npm ci`, `npm run build`, output `dist`, no environment variables. Existing `vercel.json` supports direct history-route refreshes and excludes CV/asset paths from the SPA fallback. Static not-found views do not produce server-side 404 status codes.

Before deployment:

- Review the public CV for factual accuracy and the chosen omissions.
- Confirm current employment/project status and onsite availability.
- Confirm that anonymous contribution descriptions comply with employer/client obligations.
- Review mobile and desktop layouts, keyboard navigation, 200% zoom, horizontal overflow, and browser console.
- Test direct case-study refreshes, CV viewing/downloading, and visitor email behavior on the deployed URL.
- Supply only approved screenshots or independently created demo assets later; none are fabricated here.

## Visual system and content mapping

The light editorial theme uses one locally bundled font family (DM Sans), a centered 1160px maximum container, and mobile-first grids. Shared CSS tokens define background `#F8FAFC`, surface `#FFFFFF`, primary text `#0F172A`, secondary text `#475569`, border `#E2E8F0`, control border `#64748B`, accent `#2563EB`, accent text/hover `#1D4ED8`, accent background `#EFF6FF`, and status `#15803D`. Spacing follows 4, 8, 12, 16, 24, 32, 48, and 64px steps. Existing legacy CSS overrides were consolidated into the new global stylesheet; Vue components, routing, filtering, and contact behavior are reused.

The hero makes role and stack primary, followed by the value proposition, source clarification for Vue.js, and real actions. View Work is the filled primary button; Request CV is secondary; GitHub and Contact Me use quieter actions. Header and hero requests open an email draft; the real public PDF remains available through contact View CV / Download CV links.

Cards show type, explicit status text, role, three concise contributions, and technology tags. Each card has one case-study action. The full confidentiality text is retained in a native keyboard-accessible disclosure; opening it expands the card. Full summaries, contributions, technical notes, outcomes, and stack lists remain in case studies. The original Vue.js and testing evidence remains in the independent portfolio case study; the homepage links directly to it. No professional or independent project was removed, and no screenshot/demo/metric was invented.

The proof strip uses 2/3/6 columns as space permits. Project cards use one column on small screens, two from 800px, and three featured columns from 1100px. Navigation switches to a labeled mobile menu below 1000px. Forms stack on small screens; article navigation becomes a sticky sidebar on desktop. Controls have at least 44px touch targets, visible focus, and reduced-motion handling. Native disclosures and menu behavior still need browser verification when a browser connection is available.
