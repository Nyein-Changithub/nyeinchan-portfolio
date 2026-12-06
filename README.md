# Nyein Chan Aung - Developer Portfolio

Vue 3 + TypeScript + Vite + Tailwind CSS static portfolio presenting backend, database, server, integration, and Flutter application experience. No API keys, backend, database, or message storage is required.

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

Professional claims stay within the supplied CV. Vue.js evidence comes from this independent portfolio, not company production work. Portfolio Vitest checks do not imply automated backend testing experience. Docker production experience is not claimed. The original professional job title is retained in experience; the headline reflects backend and mobile development experience rather than a Vue-focused target role. Dates remain as reported in the CV, with no invented freelance dates or years-of-experience claim.

## Public CV

`public/cv/nyein-chan-aung-cv.pdf` is a separate anonymized public version derived from the authorized source CV, with independent portfolio evidence labeled separately. The original source remains outside the build. At the owner's request, its inaccurate course section was removed while preserving all other text and six pages. The same course claim was removed from the public copy. The public version omits detailed home address, phone numbers, company/client identities, and project-specific provider references.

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

The light editorial theme uses one locally bundled font family (DM Sans), a centered 1160px maximum container, and mobile-first grids. Shared CSS tokens define background `#FAF9F6`, surface `#FFFFFF`, primary text `#18233B`, secondary text `#4D5B71`, border `#DFE3EB`, control border `#64748B`, accent `#2756E0`, accent text `#2248BC`, hover `#1F46BA`, accent background `#EEF2FF`, and status `#15803D`. Spacing follows 4, 8, 12, 16, 24, 32, 48, and 64px steps. Existing legacy CSS overrides were consolidated into the new global stylesheet; Vue components, routing, filtering, and contact behavior are reused.

The hero pairs a personal name/role/stack introduction with a selectable, CV-based contribution overview. The overview is real portfolio navigation, not a fabricated product screenshot or demo. View Work is primary; the actual public PDF is directly downloadable from the header and hero. The CV request fallback remains if that file is absent. GitHub and Contact Me are quieter actions. Experience dates remain visible; Vue.js is listed only as an independent frontend tool, with no production claim.

Cards show domain, type, status, role, and technology tags. The lead card includes a summary and three contribution bullets; supporting cards use two bullets, with full details retained in the case study. The homepage lead case study uses a wider editorial layout, followed by two supporting cards. Each card has one case-study action. The full confidentiality text is retained in a native keyboard-accessible disclosure; opening it expands the card. Full summaries, contributions, technical notes, outcomes, and stack lists remain in case studies. Vue.js and portfolio testing evidence remains in the independent portfolio case study on Work, with a verified repository link. The homepage prioritizes professional delivery scope instead. The repository URL was confirmed public using the GitHub API before linking. Professional repositories remain unlinked. No professional or independent project was removed, and no screenshot/demo/metric was invented.

The proof strip uses 2/3/6 columns as space permits. Project cards use one column on small screens and two from 800px; the lead homepage contribution spans both columns. The contribution preview stacks after the introduction on smaller screens and sits beside it from 1000px. Navigation switches to a labeled mobile menu below 1000px. Forms stack on small screens; article navigation becomes a sticky sidebar on desktop. Controls have at least 44px touch targets, visible focus, and reduced-motion handling. Native disclosures and menu behavior still need browser verification when a browser connection is available.

## Reference research and original design

Reference URLs were consulted as inspiration, with uneven access: the available content from Keiran Lovett and Hein Soe supports clear identity, contribution scope, and discoverable work; the Devfolio repository describes a simple responsive resume/portfolio. Some submitted references were inaccessible or returned JavaScript-only pages through the research tool, and no browser connection was available for a complete visual comparison. No reference code, images, avatars, project content, or distinctive design was copied. The implementation reuses this repository's Vue components and independently written CSS.

The engineering section uses native expandable rows with evidence labels beside a database-to-release contribution overview. Case-study scope boundaries are expandable while full text remains in the document. The preview buttons use ordinary keyboard navigation, `aria-pressed`, linked content IDs, and polite updates. Actual click behavior, responsive appearance, overflow, and console output still require browser verification.

## Proposed demo roadmap - not built or publicly showcased

This is a planning document only. These projects are absent from public project data, featured cards, credentials, and demo links until actually implemented and verified. One coherent flagship is preferable to several unfinished demos. The work below could strengthen evidence for full-stack applications; it cannot establish seniority, years of experience, team leadership, or production ownership by itself.

### Priority 1: OpsBoard - resource booking and operations

Purpose: demonstrate PHP/Laravel backend work integrated with a Vue.js business interface, using independently written code and synthetic resource/reservation records. Do not reuse professional schemas, screenshots, datasets, credentials, or private workflows.

Proposed stack: Laravel, Vue 3, MySQL, Redis for background work, backend feature tests, Vue tests, Docker-based local setup, and CI. These are proposed independent-project technologies, not additional production experience claims.

Build in these gates:

1. **Scope and data:** define a single-workspace resource reservation workflow, user roles, an explicit state transition table, relational schema, validation rules, and seeded synthetic examples. Include loading, empty, validation-error, and permission-denied UI states.
2. **Working vertical slice:** implement authentication, server-side authorization for three roles, resource availability, reservation creation/cancellation, server-side filtering/pagination, a Vue dashboard, and an audit trail. A user must not gain permissions by hiding/showing UI controls.
3. **Failure behavior:** add an idempotency strategy for duplicate requests, transactions and capacity consistency, notification jobs after commit, and visible job failures. Define what happens on conflicting edits and requests that reuse a key with different content.
4. **Verification:** demonstrate denied access, invalid inputs, cancelled reservations, duplicate submissions, concurrent requests for the final slot, rollback without notification dispatch, and queued-job retries. Write backend/API tests and frontend flow tests for actual behavior; publish CI status only when a real workflow exists.
5. **Delivery:** document environment setup, migrations/seeds, a Docker development workflow, API documentation, two short architecture decision records, sandbox isolation/rate limits/reset behavior, and a three-minute walkthrough. Deploy a functioning app before adding live/API-docs/repository links to the portfolio. Demo access must be limited to synthetic disposable data.

Definition of ready for portfolio: clean setup succeeds, documented core flows work, automated checks run in CI, access control and concurrency behavior are reproducible, public docs/repo/demo actually resolve, and screenshots are captured from the deployed application. Publish measured results only with a reproducible method and actual observations.

### Priority 2: Integration Reliability Lab

Purpose: add depth to OpsBoard or create a smaller separate engineering experiment around an independently mocked external provider. Cover signed webhook validation, duplicate/out-of-order events, idempotent processing, timeout/rate-limit simulations, bounded retries, failure visibility, and manual replay with an audit trail. Use synthetic payloads and redacted logs. Do not connect to private production providers.

Evidence to publish after implementation: an event lifecycle explanation, documented retry/replay rules, actual tests for each failure mode, and a short reproducible walkthrough. Treat it as a Planned Technical Experiment until the behavior exists; a diagram or UI alone is insufficient.

### Priority 3: Flutter operations companion (optional)

Purpose: demonstrate the existing mobile strength as a companion to the flagship API. Propose sign-in, assigned tasks/reservations, offline read access, queued edits, and a clearly defined reconciliation policy. Test interrupted sync, expired authentication, and repeated submissions with synthetic records. Keep the homepage balanced around actual backend, server, integration, and mobile experience.

### Evidence pack for reviewers

- Recruiter: one clear live entry point, role/stack summary, current CV, and a concise scope statement.
- Interviewer: a three-minute working flow, a failed request handled correctly, source navigation, and API documentation.
- Tech lead / CTO: authorization tests, transaction/idempotency decisions, failure behavior, setup/CI, and explicit limitations.
- Product/project manager: a small bounded workflow, acceptance criteria, user-visible error states, and a truthful delivery status. Do not invent business impact or team responsibilities.

## Navigation and presentation refinements

The header links to homepage Work, Skills, Experience, and Contact sections. A shared navigation composable selects the active item from the route/hash and scroll position. Custom RouterLink rendering avoids Vue Router marking every homepage hash as active merely because it shares `/`. Desktop and mobile links use the same selected state and `aria-current`; active styling includes background, font weight, and an underline or border, not color alone. Work archive/detail pages retain the Work state. Scroll listeners are passive, batched with requestAnimationFrame, and cleaned up when unmounted. Unit and mounted-composable tests cover route changes, interrupted smooth-scroll selection, section boundaries, page-bottom selection, and listener/timer cleanup. Same-hash navigation explicitly scrolls back to its target. Click feedback remains stable during smooth scrolling and cancels on user scroll input.

The hero description is shorter and prioritizes Laravel, Flutter, MySQL, REST APIs, server setup, deployment, integrations, and mobile releases. The skills groups are Backend & APIs, Database & Server, and Mobile & Web. App Store wording remains participation; Google Play publishing is supported by the source CV. The delivery overview describes work across projects, not sole ownership or a completed healthcare launch.

A faint CSS radial background adds depth without external imagery or download cost. Small hover motion and a one-time panel arrival avoid delaying visible content. Both are disabled when reduced motion is requested. No background image, animated canvas, autoplay, or scroll-reveal dependency was added.
