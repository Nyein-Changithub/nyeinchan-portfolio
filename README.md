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
- `src/style.css`: Tailwind entry, base layouts, focus states, and reduced-motion support.
- `src/styles/soft-ui.css`: current graphite/violet/cyan dark and light tokens, soft shadows, selective glass surfaces, and responsive presentation. Loaded after the base stylesheet.
- `src/composables/theme.ts`, `src/components/ThemeToggle.vue`, `public/theme-init.js`: shared theme state, accessible toggle, safe persistence, and preference application before first paint.
- `tests/`: project publication/confidentiality checks, direct page rendering, filters, CV assets, internal links, and fragment targets.

Homepage order: Home (hero, CTAs, and proof bar), About, Skills, Experience, Projects (up to three professional contributions and engineering evidence), Education, Contact. Healthcare, transport, and hotel API contributions are featured. All six case studies remain available in Work, including e-commerce, sales integration, and the independent Vue.js portfolio. The old planned experiment route renders not-found recovery; unbuilt work is not listed or featured.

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

The hero pairs name/role/stack with a circular owner-portrait frame and an honest initials fallback. This is a conceptual illustration, not a product demo or company screenshot. View Work is primary; the actual public PDF is directly downloadable from the header and hero. The CV request fallback remains if that file is absent. GitHub and Contact Me are quieter actions. Experience dates remain visible; Vue.js is listed only as an independent frontend tool, with no production claim.

Compact cards combine a small domain illustration, project type, full title, concise summary, four technology tags, and a case-study action. Role and confidentiality are grouped in an expandable scope note. Independent source/demo actions are shown only for existing configured destinations. Full contribution lists remain in case studies; no work content was removed. The full confidentiality text is retained in a native keyboard-accessible disclosure; opening it expands the card. Full summaries, contributions, technical notes, outcomes, and stack lists remain in case studies. Vue.js and portfolio testing evidence remains in the independent portfolio case study on Work, with a verified repository link. The homepage prioritizes professional delivery scope instead. The repository URL was confirmed public using the GitHub API before linking. Professional repositories remain unlinked. No professional or independent project was removed, and no screenshot/demo/metric was invented.

The proof strip uses 2/3/6 columns as space permits. Project cards use one column on small screens, two from 800px, and three from 1000px. There is no oversized full-width lead card. The workspace stacks below the introduction on smaller screens and sits beside it from 1000px. Navigation switches to a labeled mobile menu below 1000px. Forms stack on small screens; article navigation becomes a sticky sidebar on desktop. Controls have at least 44px touch targets, visible focus, and reduced-motion handling. Native disclosures and menu behavior still need browser verification when a browser connection is available.

## Reference research and original design

Reference URLs were consulted as inspiration, with uneven access: the available content from Keiran Lovett and Hein Soe supports clear identity, contribution scope, and discoverable work; the Devfolio repository describes a simple responsive resume/portfolio. Some submitted references were inaccessible or returned JavaScript-only pages through the research tool, and no browser connection was available for a complete visual comparison. No reference code, images, avatars, project content, or distinctive design was copied. The implementation reuses this repository's Vue components and independently written CSS.

The engineering section uses native expandable rows with evidence labels beside a database-to-release contribution overview. Case-study scope boundaries are expandable while full text remains in the document. The workspace uses a labeled native range input with degree text and a reset button. Keyboard arrows can rotate it without pointer input. Actual click behavior, responsive appearance, overflow, and console output still require browser verification.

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

The header links to Home, About, Skills, Experience, Projects, Education, and Contact in document order. Existing `#work` and `#expertise` fragments remain valid; Projects continues to select the Work archive and case-study routes. Bare `/` selects Home. Navigation destinations and scroll selection share one ordered definition. A shared navigation composable selects the active item from the route/hash and scroll position. Custom RouterLink rendering avoids Vue Router marking every homepage hash as active merely because it shares `/`. Desktop and mobile links use the same selected state and `aria-current`; active styling includes background, font weight, and an underline or border, not color alone. Work archive/detail pages retain the Work state. Scroll listeners are passive, batched with requestAnimationFrame, and cleaned up when unmounted. Unit and mounted-composable tests cover route changes, interrupted smooth-scroll selection, section boundaries, page-bottom selection, and listener/timer cleanup. Same-hash navigation explicitly scrolls back to its target. Click feedback remains stable during smooth scrolling and cancels on user scroll input.

The hero description is shorter and prioritizes Laravel, Flutter, MySQL, REST APIs, server setup, deployment, integrations, and mobile releases. The skills groups are Backend & APIs, Database & Server, and Mobile & Web. App Store wording remains participation; Google Play publishing is supported by the source CV. The delivery overview describes work across projects, not sole ownership or a completed healthcare launch.

The visual presentation uses a charcoal/violet theme, a CSS atmosphere, and a progressively enhanced original 3D mascot. Text and CTAs remain immediately visible; motion follows the global pause and OS reduced-motion settings.

## Portrait, domain artwork, and motion

- `src/components/DeveloperPortrait.vue` shows the owner's real portrait when supplied, with an honest NCA initials fallback. `vite.config.ts` only defines its public URL for an existing approved file. See `public/profile/README.md`; no stock or generated person is presented as the owner. Failed image loads also fall back to initials.
- `src/components/ProjectVisual.vue` contains original inline SVG domain illustrations for healthcare, transport (bus), hotel, commerce, integration, and independent web work. Cards, the contribution selector, and case-study headers reuse them. Captions explicitly identify conceptual illustrations, not screenshots, launch evidence, or confidential internal architecture. Artwork has accessible names, no external image requests, and no brand assets.
- The current soft UI theme uses graphite `#252830`, surfaces `#292D36`, primary text `#EEF0F5`, secondary text `#B9C0CE`, and violet/cyan accents. Light mode uses `#E8EBF0` with dark text. Buttons use dark text on violet; focus rings and selected navigation remain visible across routes.
- `src/composables/revealMotion.ts` uses a one-shot IntersectionObserver to add transform-only arrivals. Content is never initially hidden, so JavaScript/observer failure does not prevent reading. It disconnects on unmount and stops when reduced-motion preferences change. Hover depth is limited to local SVG artwork on fine-pointer devices. No custom cursor, audio/video autoplay, or scroll hijacking is included. The page-wide CSS atmosphere and Three.js mascot share pause, visibility, and reduced-motion controls.
- Layouts target mobile, tablet, laptop, and desktop through flexible containers and existing 640/800/1000px breakpoints, plus a 1600px wide-screen cap. Portrait and SVG areas reserve dimensions; SVGs scale rather than overflow. This describes implemented behavior, not certification on every browser/device.

### Portfolio completeness review

Present: owner identity, role, truthful stack, location/availability, CV access, GitHub/email, professional case studies with explicit contribution scope, independent work label and verified source link, grouped skills, engineering practices, experience dates, business background, accessible contact composition, metadata/favicon, navigation, and not-found recovery. The experience introduction now provides concise background context without adding a long About section.

Still needs owner input: real portrait; optional approved LinkedIn URL, education/languages if desired and verified, independent demo URLs/docs after implementation, and approved screenshots only if publication is allowed. No education, courses, testimonials, awards, seniority, or metrics were fabricated to fill a checklist. The inaccurate course remains removed. The unbuilt demo roadmap stays in this README, outside public project data.

Additional references consulted: [Brittany Chiang](https://brittanychiang.com/) for concise identity/about/experience navigation, and [Josh W. Comeau](https://www.joshwcomeau.com/) for useful interactive content. The user-supplied references were also attempted again, including the added Render URL; several remained inaccessible or JavaScript-only through research tools. No complete visual comparison was possible without a browser connection. References are inspiration only; their code, artwork, and personal claims are not reused.

Before deployment, test the new visuals and navigation at 320/375/768/1024/1440/1920px, portrait fallback, keyboard focus, 200% zoom, reduced motion, and the browser console. Automated render/lifecycle checks and SVG-art inspection complement these checks but do not replace real browser layout verification.

## Compact project collection and CSS 3D workspace

The latest layout removes the former full-width lead card, separate metadata header, repeated contribution panels, and long visible role blocks. Homepage and Work use the same compact `ProjectCard`: domain image, type/status, title, description, tags, case-study link, and expandable role/disclosure. Existing professional work stays anonymized; no missing live-demo link is fabricated. Independent source links are conditional on the existing verified repository field. `ContributionPreview.vue` remains reusable but is no longer rendered on the homepage.

`DeveloperWorkspace.vue` composes seven original six-face `WorkspaceBlock.vue` cuboids: a desk, monitor, stand, base, server, phone, and keyboard. CSS perspective and preserve-3d create actual depth. Rotation is user-controlled using a native range input; Reset restores the default angle. The scene has no downloaded avatar/model, copyrighted reference assets, WebGL dependency, or perpetual JavaScript render loop. The later spatial presentation adds a slow CSS float under the global motion controls. The decorative geometry is hidden from assistive technology while its caption and controls remain accessible. Reduced-motion preferences disable transition/arrival effects; intentional user-controlled rotation remains available.

Engineering, grouped skills, and experience spacing is reduced while detailed scope stays accessible. Developer portrait support and domain SVG artwork are retained. The user still needs to provide a real portrait; the initials fallback is intentional. References inspired the direction only: compact project organization from Devfolio's resume-style approach, role clarity from the available Keiran Lovett content, and grouped work/experience/stacks from the available Hein Soe content. Several supplied sites remained inaccessible or JavaScript-only through the available research tool; no complete browser visual comparison is claimed.

Actual device layout, rendered 3D appearance, live pause behavior, overflow, and browser console still require browser verification if no browser connection is available. Build, route, render, and accessibility-markup checks are complementary rather than substitutes.

## Page-wide spatial presentation and Chrome research status

The current presentation follows the owner-supplied Moncy reference screenshot in its broad direction: charcoal background, violet light, a large original character, and clear content hierarchy. No reference avatar, code, or site assets are reused. `PortfolioAtmosphere.vue` supplies the fixed CSS grid, light fields, six-face objects, and orbit across routes. `DeveloperMascot.vue` replaces the previous desk scene in the hero. The old reusable workspace components remain available but are not rendered on the homepage.

`src/graphics/mascotScene.ts` builds an original robot from procedural Three.js geometry and lights, with no model/image requests. Its graphics code loads separately from the main bundle. The character follows bounded mouse input, gently floats, caps rendering at 30 fps and pixel ratio at 1.5, and stops offscreen, when paused, in background tabs, and for reduced motion. Reduced motion displays a static rendered pose. No WebGL/loading support leaves the original inline SVG visible. The character is explicitly a mascot illustration, never a portrait of the owner. Geometry, materials, observer, listeners, and animation frames are disposed on navigation. WebGL context loss returns to the static illustration.

`spatialMotion.ts` owns motion preferences, visibility, pointer parallax, and bounded card tilt. CSS parallax updates are batched into requestAnimationFrame on input only; the separate mascot render loop runs only while visible and motion is permitted. Cards and technical surfaces use a maximum local tilt of 2.5/3 degrees. Global pointer rotation is bounded to 7/4 degrees. There is no scroll hijacking or animated text gate. Pause motion disables page-wide motion and resets pointer transforms; OS reduced motion overrides it. Background-tab visibility stops active motion. Events/frames are cleaned up on unmount. CSS fallback remains static when scripting is unavailable, and smaller screens hide the grid/secondary object.

Working principles are presented as an approach to engineering, separately from CV-reported contributions. No senior title, leadership history, architecture ownership, metrics, or production outcomes were invented. Existing compact project descriptions, anonymized case studies, exact experience dates, and public CV remain intact.

Chrome was explicitly requested for new research. The Chrome selector returned unavailable. The user chose to wait for Chrome connection rather than use web search, so **no new substitute web research was performed for this pass**. Earlier reference notes remain historical research, not a claim of a new visual/browser review. Chrome visual research, page-wide animation review, live pointer/keyboard behavior, console inspection, and device overflow checks remain pending connection. Enable the ChatGPT browser extension through Settings / Computer use to support that review.

Motion lifecycle tests verify input-frame batching, tilt bounds, pause/reset, initial and changed OS preference, background-tab visibility, coarse-pointer exclusion, and cleanup. Preference/visibility disablement resets motion synchronously, including changes before the first Vue update. Face transparency is applied to individual cube faces to preserve the parent's actual 3D geometry.

### Current implementation verification

The test suite additionally checks server-rendered mascot fallback, unavailable WebGL, the shared pause/offscreen contract, observer/scene disposal, and navigation during lazy loading. These tests mock the renderer lifecycle; they do not certify GPU output, frame rate, mobile layout, or console behavior on a real browser. The Three.js lazy chunk adds a graphics download; measure its effect with a connected browser before deployment.

## Seven-section portfolio structure

The homepage now has clear Home, About, Skills, Experience, Projects, Education, and Contact destinations. The existing dark/violet theme, original 3D mascot, CV links, compact project cards, domain artwork, experience dates, contact composer, and detailed case studies remain. About introduces the verified backend/data, integration/infrastructure, and mobile/release scope. Engineering evidence stays after the projects as supporting detail rather than being removed.

`navigationItems` in `activeNavigation.ts` is the shared source for desktop/mobile menu order and scroll selection. The header uses a compact seven-link layout on large screens; smaller layouts use the existing keyboard-accessible menu with a viewport-bounded scroll area. Home is selected at the root URL. Existing public route and hash destinations are preserved.

Education is prepared as a data-driven section, but the current source/public CV contains no verified degree, institution, or academic dates. The `education` array intentionally starts empty. Until the owner supplies confirmed details, the section offers an actual email enquiry link instead of fabricated credentials, dates, or course attendance. Provide qualification, institution, period, and Completed/In progress status to replace the enquiry card.

The owner supplied a YouTube reference (`ni1w87JjeY4`). Chrome selection again returned unavailable, so the video was not watched and no claim of matching its unseen layout or animation is made. This change implements the requested seven-section structure using the established design. Reference-specific visual comparison, real mobile/desktop layout, live keyboard behavior, and console/overflow review still require a connected browser or supplied reference screenshots.

## Graphite soft UI and selective glass

The latest presentation takes inspiration from the public source at https://github.com/naveenkashyap2/New-portfolio (React/Tailwind). This portfolio keeps its own Vue/TypeScript implementation, content, artwork, and components; no reference portrait, CV, project claims, statistics, or client assets are imported. The shared design direction is graphite soft UI, rounded raised/inset surfaces, violet/cyan accents, and selective translucent glass.

- Floating rounded navigation preserves all seven section destinations, current-section feedback, CV access, and mobile-menu behavior. Small screens show the CV icon with a full accessible name.
- The hero groups identity, role, real CTAs, an owner-portrait frame, and six evidence items in one rounded panel. No stock or generated face represents the owner.
- Background cubes and orbital geometry are replaced by CSS light fields and a subtle grid. The same global pause/reduced-motion/visibility controls still apply. No new graphics dependency is added.
- Shared soft UI styles cover homepage, Work archive, case studies, grouped skills, timeline, education, contact form, footer, filters, and buttons. Main text uses opaque surfaces; navbar and selected frames use backdrop blur when supported, with solid fallbacks.
- Dark is the default. The accessible sun/moon control switches between dark and light; `nca-portfolio-theme` persists only the theme preference. Storage errors do not break the control. A small public script applies the saved preference before the application loads. Cross-tab changes and browser theme-color metadata are synchronized.
- Professional copy, evidence boundaries, dates, real destinations, and education's unconfirmed-data fallback are unchanged. The private source CV remains outside `public/` and is not included in the build.

Theme tests cover preference restoration/validation, toggle and persistence, disabled storage, cross-tab changes, listener cleanup, initial HTML behavior, SSR fallback, and WCAG AA contrast for core text/link colors and primary button gradient endpoints. Existing route, fragment, confidentiality, navigation, and motion tests remain. Contrast token checks do not certify all translucent/composited states.

The Chrome tool can list tabs but page attachment returns: “Browser attachment requires a network policy. Update the Codex desktop app to the latest version and retry.” The reference's source was read, but no successful live visual comparison or real-browser responsive/console certification is claimed for this pass. The latest portrait-based hero does not import the optional mascot; Three.js is consequently absent from the production bundle. Its source and unit tests remain reusable.

## Pointer effects, section motion, and the portrait slot

The owner-provided reference screenshots guide this pass: a small gradient dot inside a fine ring, expanded hover state, a brief click ripple, short section arrivals, and a circular portrait frame. `PointerEffects.vue` and `pointerEffects.ts` implement original pointer decoration without intercepting clicks, using one scheduled frame per input batch. It activates only for fine mouse input after a valid position update. Touch/coarse input, keyboard use, text editing controls, OS reduced motion, global pause, blur, and background-tab visibility keep or restore the native cursor. All listeners, frames, timers, and the native-cursor CSS class are cleaned up. Forced-colors mode keeps a native cursor. No always-running pointer render loop is used.

`revealMotion.ts` observes the homepage's actual sections in document order. Entry applies a brief arrival; leaving removes it so re-entry can animate again. Grids receive short staggered arrivals. Content is never initially hidden; navigation and reading work without observers or animation. Global pause and OS preference changes disconnect/reset motion; resuming re-observes sections.

The earlier robot was decorative artwork, not an AI assistant or the owner's photograph. It is no longer rendered in the hero. `DeveloperPortrait.vue` now supports a featured circular mode with a gradient ring and fixed image dimensions. Add the owner's approved real image under `public/profile/portrait.webp` (or another supported extension described there), restart Vite, and rebuild/redeploy. Until then the frame shows NCA initials. Failed loads also return to initials. The compact identity copy and all professional facts remain intact.

AI chat is deliberately deferred at the owner's request. No chatbot launcher, fake AI conversation, public API key, or new AI experience claim is included. A later implementation needs a separate scope covering public evidence, truthful answers, server-side credentials, privacy, and rate limits.

Tests cover pointer frame batching, interactive hover, repeated click ripples, native-cursor restoration, touch/coarse exclusion, text input, pause, blur/exit, cleanup, section re-entry, reduced motion, configured portrait dimensions, and the homepage's portrait/absence of a chatbot. These complement build and route checks; live browser cursor feel, scrolling, portrait crop, mobile overflow, and console still require browser verification.

## Header, toolkit, and professional profile refinements

The header now exposes Home, About, Skills, Experience, Projects, and Contact. Education remains in the document and its existing anchor still resolves, but it is omitted from the menu at the owner's request. Larger header typography, per-item hover/focus/current colors, and a gradient Hire Me link to `/#contact` replace the header CV action; actual CV downloads remain in the hero, About, and Contact.

The owner-confirmed KBZ and AYA payment gateway integration skills join a right-to-left toolkit strip. This does not disclose any payment credentials, endpoints, transaction details, clients, or project identities. The duplicate visual marquee list is hidden from assistive technology; pause/reduced motion turns it into a static wrapping list. Hover and focus pause scrolling.

About uses an identity/contact panel with the supplied public LinkedIn profile URL and a separate contribution summary. Skills retain evidence-qualified categories with compact colored chips rather than proficiency percentages or unsupported technologies. Experience uses title, description, and contribution bullets. Per the owner's correction that the previously described freelance work belongs to company projects, it is grouped under the anonymized professional role without invented project dates. AI sales case-study wording also reflects the correction. The PDF has not been rewritten in this pass; its freelance wording should be reviewed at the next CV update.

Contact now spans the available section width with left-aligned text: two columns on wider screens for summary/actions and contact details, one column on small screens. The optional composer remains collapsed. A noninteractive `AI Assistant / Coming soon` note occupies the lower-right slot; it has no chat behavior, service, or model connection. The former floating Pause motion control is replaced by a compact header control (inside the menu on small screens), preserving a way to stop moving content and cursor effects.
