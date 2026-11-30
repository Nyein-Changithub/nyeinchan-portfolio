# Nyein Chan Aung — Developer Portfolio

Vue 3 + TypeScript + Vite + Tailwind CSS static portfolio. No PHP, SSR, database, API keys, or server functions are required.

## Local development

Use Node.js 20.19+ or 22.12+ (an active LTS release is recommended).

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

## Structure

- `src/data/portfolio.ts`: typed profile, strengths, standards, career timeline, and project content.
- `src/types/portfolio.ts`: content contracts; professional work and demos have explicit evidence and status fields.
- `src/composables/projectFilters.ts`: category/type filtering and URL value normalization.
- `src/components/`: reusable header, cards, filters, contact composer, and conceptual system sketches.
- `src/views/`: homepage, project index, detail page, and not-found view.
- `src/router.ts`: history-based routes, section scrolling, and lazy-loaded secondary pages.
- `src/style.css`: Tailwind entry point, design tokens, responsive styles, and reduced-motion handling.
- `tests/portfolio.test.ts`: filters and public-content integrity checks.
- `vercel.json`: static Vite deployment, history-route fallback, and basic response headers.

## Content policy

The copy is based on the supplied CV and the user's confirmed framing. No performance metrics, repository URLs, implementation internals, or sole-ownership claims are invented. Each professional case study includes an explicit note about details not specified in the CV. The visual diagrams are labeled conceptual rather than verified internal architecture. Product-reference URLs are separate from demo/repository links.

The Booking Consistency Lab is planned, not built. Its page describes proposed work and planned verification. It is excluded from the homepage's featured professional work. The GitHub profile is linked; individual repositories have not been verified or invented.

The experience timeline retains the CV's Apr 2025–Present entry, explicitly labeled “Current in CV.” Update this when employment status changes. Freelance dates remain unspecified.

### Public CV

The original CV is intentionally not copied into the public directory. To enable a download:

1. Prepare a public-safe PDF with the contact information you want to share.
2. Put it in `public/cv/nyein-chan-aung-cv.pdf`.
3. Rebuild or redeploy. Restart Vite if developing locally. `vite.config.ts` detects the PDF automatically.

The preferred filename wins; a single differently named PDF also works. Multiple PDFs without the preferred filename leave the request fallback enabled. No network probe is used, so Vercel’s SPA fallback cannot be mistaken for a PDF.

Until then, Request CV links to the contact section, where visitors can copy the address, compose an email, or open Gmail. With a PDF present, View CV opens it in a new tab and Download CV uses a direct same-origin download link. The public profile contains city, email, and GitHub, not phone numbers or a detailed home address.

### Contact behavior

The form validates name, email, and message in the browser, then opens a `mailto:` draft in the visitor's configured email app. It never claims that an email was sent. The site has no submission endpoint and stores no messages. A copy-email button, direct email link, copy-draft button, and browser Gmail composer are available as fallbacks. Clipboard failures show manual-copy instructions and a selectable draft. Feedback never claims delivery, and form contents remain available after composing or copying. Gmail receives draft fields only when the visitor follows its link and may require sign-in. To add actual form delivery later, connect an appropriate service and implement server-side validation, abuse protection, and honest error states.

## Vercel deployment

Import this repository in Vercel, choose the **Vite** preset, and use:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`
- Node: a supported LTS version meeting Vite's minimum
- Environment variables: none

The committed `vercel.json` serves SPA routes such as `/work/telemedicine-workflows` through `index.html`, preserving generated asset and CV paths. A static SPA's not-found view does not produce a server-side 404 status. Deployment is not performed by the local build.

DM Sans and Manrope variable fonts are bundled locally through Fontsource with system fallbacks and font-display: swap. There are no third-party font requests, analytics, or tracking integrations.

## Review checklist

- Confirm any employment-status updates and whether all named project attributions remain suitable for publication.
- Review the public-safe CV before enabling downloads.
- Supply verified public repository URLs before linking individual demos.
- Test the final deployed URL, including direct detail-page refreshes and the visitor email-app behavior.

## မြန်မာလို အကျဉ်း

Content ပြင်ရန် `src/data/portfolio.ts` ကို အသုံးပြုပါ။ CV မှာ မဖော်ပြထားတဲ့ technical အသေးစိတ်တွေကို ခန့်မှန်းမရေးထားပါဘူး။ Demo ကို planned အဖြစ်သာပြထားပါတယ်။ Contact form က email app ဖွင့်ပေးတာဖြစ်ပြီး website ကနေ message တိုက်ရိုက်မပို့ပါဘူး။ Public CV မထည့်ရသေးသ၍ “Request CV” action ကို ပြထားပါတယ်။

## Recruiter readiness

Primary prose is 16px with 1.65 line height; labels and diagram captions have a
12px minimum across breakpoints. Cards name the actual projects and show their
CV-reported status. Professional contributions are separate from planned work.
The hero and contact section expose GitHub, direct email, and shared CV actions.

Before making stronger mid/senior claims, supply evidence: a public-safe CV,
verified repository URLs, and a concrete engineering decision from actual work
(problem, personal responsibility, alternatives, tradeoff, verification, result).
Add measurements only when documented. The original CV is not in this checkout;
this refinement preserves the existing CV-based content rather than independently
verifying it. Ongoing employment and project status still need current confirmation.

Set each project's `repository` / `liveDemo` in `src/data/portfolio.ts` only when
the public URL exists. A repository containing a plan does not mean the demo is
built: update status, evidence, and contributions together when implementation is
verified. Do not publish employer code. This local refinement does not deploy to
Vercel; push the reviewed changes through the existing deployment workflow.
