import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { existsSync } from 'node:fs'
import App from '../src/App.vue'
import { education, profile, publicProjects } from '../src/data/portfolio'
import HomeView from '../src/views/HomeView.vue'
import WorkView from '../src/views/WorkView.vue'
import CaseStudyView from '../src/views/CaseStudyView.vue'
import NotFoundView from '../src/views/NotFoundView.vue'

// Render-only checks; no SSR runtime is shipped in production.
async function renderPage(path: string) {
  vi.stubGlobal('document', { title: '' })
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: HomeView },
      { path: '/work', component: WorkView },
      { path: '/work/:slug', component: CaseStudyView },
      { path: '/:pathMatch(.*)*', component: NotFoundView },
    ],
  })
  const app = createSSRApp(App).use(router)
  await router.push(path)
  await router.isReady()
  const html = await renderToString(app)
  return { html, title: document.title }
}
const originalCvUrl = profile.cvUrl
afterEach(() => {
  profile.cvUrl = originalCvUrl
  vi.unstubAllGlobals()
})

describe('recruiter-facing pages', () => {
  it('leads with the target stack, real CTAs, and at most three professional contributions', async () => {
    const { html } = await renderPage('/')
    const hero = html.split('<section class="hero')[1]?.split('</section>')[0]
    expect(hero).toContain('Full-Stack &amp; Mobile Engineer')
    for (const term of [
      'PHP',
      'Laravel',
      'Flutter',
      'REST APIs',
      'MySQL',
      'View Case Studies',
      'Download CV',
      'GitHub',
      'Contact',
    ])
      expect(hero).toContain(term)
    expect(hero?.split('class="toolkit-marquee"')[0]).not.toContain('Vue.js')
    expect(hero).toContain('Vue.js / TypeScript')
    expect(hero).not.toContain('— portfolio')
    expect(hero).not.toContain('this portfolio only')
    expect(hero).toContain('OneSignal Push Notifications')
    expect(hero).toContain('Cloudflare Image Upload')
    expect(hero).toContain('Cloudflare Workers')
    expect(hero).toContain('ZEGOCLOUD')
    expect(hero).toContain('Supabase')
    expect(hero).toContain('server deployment')
    expect(hero).toContain('mobile store releases')
    expect(html).toContain('Production experience since 2025')
    expect(hero).toContain('portrait-featured')
    if (profile.portraitUrl) {
      expect(hero).toContain(`src="${profile.portraitUrl}"`)
      expect(hero).toContain('alt="Portrait of Nyein Chan Aung"')
    } else expect(hero).toContain('Nyein Chan Aung initials')
    expect(hero).not.toContain('developer-mascot')
    expect(hero).not.toContain('Work at a glance')
    expect(html).not.toContain('View Demo')
    expect(html).not.toContain('Booking Consistency')
    expect(html).not.toContain('OpsBoard')
    const cards = html.match(/<article class="project-card(?:\s|")/g) || []
    expect(cards.length).toBeGreaterThan(0)
    expect(cards.length).toBeLessThanOrEqual(3)
    expect(html).toContain('Real-Time Healthcare &amp; Consultation Platform')
    expect(html).toContain('/work/ai-sales-agent')
    expect(html).not.toContain('/work/hotel-api-integration')
    const order = [
      'id="home"',
      'id="about"',
      'id="expertise"',
      'id="experience"',
      'id="work"',
      'id="engineering"',
      'id="education"',
      'id="contact"',
    ].map((id) => html.indexOf(id))
    expect(order.every((position) => position > 0)).toBe(true)
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })
  it.each([
    ['/', '/#home', 'location'],
    ['/#home', '/#home', 'location'],
    ['/#about', '/#about', 'location'],
    ['/#work', '/#work', 'location'],
    ['/#expertise', '/#expertise', 'location'],
    ['/#experience', '/#experience', 'location'],
    ['/#contact', '/#contact', 'location'],
    ['/work', '/#work', 'page'],
    ['/work/telemedicine-workflows', '/#work', 'page'],
  ])('marks only the correct navigation item for %s', async (path, href, current) => {
    const { html } = await renderPage(path)
    for (const label of ['Main navigation', 'Mobile navigation']) {
      const nav = [...html.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)]
        .map((match) => match[0])
        .find((markup) => markup.includes(`aria-label="${label}"`))
      expect(nav).toBeDefined()
      expect(nav).toContain(`href="${href}" class="nav-current" aria-current="${current}"`)
      expect((nav?.match(/aria-current=/g) || []).length).toBe(1)
    }
  })

  it('provides six header destinations in order without losing the engineering evidence', async () => {
    const { html } = await renderPage('/')
    const ids = ['home', 'about', 'expertise', 'experience', 'work', 'contact']
    for (const nav of html.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)) {
      const destinations = [...nav[0].matchAll(/href="\/#([^"]+)"/g)].map((match) => match[1])
      expect(destinations).toEqual(ids)
    }
    for (const id of ids) expect(html.match(new RegExp(`id="${id}"`, 'g'))).toHaveLength(1)
    expect(html).toContain('Backend foundations. Connected applications.')
    expect(html).toContain('Engineering &amp; delivery')
    expect(html).toContain('Education &amp; Training')
    expect(html).toContain('Professional Web Developer Course')
    expect(html).toContain('Fairway Technology · March–June 2023')
    expect(html).toContain('Bachelor of Arts (Myanmar)')
    expect(html).toContain('Magway University · 2019')
    expect(html).not.toContain('Ask about education')
    expect(html).not.toMatch(/IBM|Master of/i)
  })
  it('renders only supplied education entries and keeps the enquiry fallback honest', async () => {
    education.push({
      qualification: 'Verified qualification fixture',
      institution: 'Verified institution fixture',
      period: 'Test period',
      status: 'Completed',
    })
    try {
      const { html } = await renderPage('/')
      expect(html).toContain('Verified qualification fixture')
      expect(html).toContain('Verified institution fixture')
      expect(html).toContain('Test period')
      expect(html).not.toContain('Ask about education')
    } finally {
      education.pop()
    }
  })

  it('keeps pointer decoration hidden from assistive technology and defers the chatbot', async () => {
    const { html } = await renderPage('/')
    expect(html).toMatch(/class="pointer-effects[^"]*"[^>]*aria-hidden="true"/)
    expect(html).not.toContain('developer-mascot')
    expect(html).toContain('AI Assistant')
    expect(html).toContain('Coming soon')
    expect(html).not.toContain('site-motion-control')
    expect(html).not.toContain('Naveen')
  })

  it('uses Hire Me, verifies the owner LinkedIn destination, and shows payment tools without invented freelance dates', async () => {
    const { html } = await renderPage('/')
    expect(html).toContain('Hire Me')
    expect(html).toContain('https://www.linkedin.com/in/nyein-chan-aung-4ba726250/')
    expect(html).toContain('KBZ Payment Gateway')
    expect(html).toContain('AYA Payment Gateway')
    expect(html).toContain('experience-contributions')
    expect(html).toContain('skill-chips')
    expect(html).not.toContain('dates not specified')
    expect(html).not.toContain('Freelance Software Developer')
    const header = html.split('</header>')[0]
    expect(header).not.toContain('>Education<')
    expect(header).not.toContain('Download CV')
  })

  it('keeps cards compact while preserving descriptions, full case studies, and real independent links', async () => {
    const { html } = await renderPage('/work')
    const cards = [...html.matchAll(/<article class="project-card[^>]*>[\s\S]*?<\/article>/g)].map(
      (match) => match[0],
    )
    expect(cards.length).toBe(publicProjects.length)
    for (const card of cards) {
      expect(card).toContain('compact-project-description')
      expect(card).toContain('Role &amp; scope')
      expect(card).toContain('Conceptual illustration')
      expect(card).not.toContain('project-bullets')
      expect(card).not.toContain('project-featured')
      expect(card).not.toContain('Live demo')
    }
    expect(html).toContain('https://github.com/Nyein-Changithub/nyeinchan-portfolio')
  })

  it('keeps the CV request fallback when the PDF is absent', async () => {
    profile.cvUrl = null
    const { html } = await renderPage('/')
    expect(html).toContain('Request CV')
    expect(html).not.toContain('Download CV')
    expect(html).not.toContain('href="/cv/')
  })
  it('offers direct view and download links to the real CV', async () => {
    const { html } = await renderPage('/')
    expect(html).toContain('View CV (PDF)')
    expect(html).toContain(`href="${profile.cvUrl}"`)
    expect(html).toMatch(/href="\/cv\/[^\"]+"[^>]*download/)
  })
  it('offers a compact direct-contact card and keeps the optional composer collapsed', async () => {
    const { html } = await renderPage('/')
    const contact = html.slice(html.indexOf('id="contact"')).split('</section>')[0]
    expect(contact).toContain('compact-contact-card')
    expect(contact).toContain('contact-detail-list')
    expect(contact).toContain('Send Email')
    expect(contact).toContain('+959 257 412 865')
    expect(contact).toContain('href="tel:+959257412865"')
    expect(contact).toContain(`mailto:${profile.email}?subject=Portfolio%20enquiry`)
    expect(contact).toContain('Download CV')
    expect(contact).toContain('Write a message instead')
    expect(contact).toMatch(/<details class="contact-composer">/)
    expect(contact).not.toContain('Request CV')
    expect(contact).not.toContain('contact-grid')
  })
  it('provides an honest contact composer and accessible navigation controls', async () => {
    const { html } = await renderPage('/')
    expect(html).toContain('Compose email')
    expect(html).toContain('Nothing is submitted or stored')
    expect(html).toContain('class="skip-link" href="#main"')
    expect(html).toContain('aria-label="Open navigation"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('aria-live="polite"')
  })
  it('shows independent frontend work separately from professional contributions', async () => {
    const { html } = await renderPage('/work?category=frontend&type=independent')
    expect(html).toContain('Independent Portfolio Project')
    expect(html).toContain('Vue.js Developer Portfolio')
    expect(html).not.toContain('/work/telemedicine-workflows')
  })
  it.each([
    ['payment-gateway-package', 'Independent Library / Package', 'View package'],
    ['employee-self-assessment', 'Independent Application', 'Try sample demo'],
    ['flutter-engineering-guide', 'Engineering Writing', 'Read guide'],
    ['qr-vcard', 'Independent Application', 'Try sample demo'],
  ])('exposes the source and correct resource type for %s', async (slug, kind, action) => {
    const project = publicProjects.find((item) => item.slug === slug)!
    expect(project.repository).toBeTruthy()
    expect(project.resource?.url).toMatch(/^https:\/\//)
    expect(project.liveDemo).toBeNull()
    for (const path of ['/', '/work?type=independent', `/work/${slug}`]) {
      const { html } = await renderPage(path)
      expect(html).toContain(kind)
      expect(html).toContain(`href="${project.repository}"`)
      expect(html).toContain(`href="${project.resource!.url}"`)
      expect(html).toContain(action)
      expect(html).not.toContain('Live demo')
    }
  })
  it('includes anonymized professional web maintenance in frontend filters', async () => {
    const { html } = await renderPage('/work?category=frontend&type=professional')
    for (const slug of [
      'transport-mobile-maintenance',
      'hotel-api-integration',
      'ecommerce-maintenance',
    ]) {
      expect(html).toContain(`/work/${slug}`)
    }
    expect(html).toContain('admin dashboard')
    expect(html).not.toContain('/work/developer-portfolio')
    expect(html).not.toContain('Vue.js')
  })
  it.each(['employee-self-assessment', 'qr-vcard'])(
    'shows only the isolated public demo access for %s',
    async (slug) => {
      const project = publicProjects.find((item) => item.slug === slug)!
      expect(project.resource!.url).toMatch(/\/demo\/login$/)
      expect(project.demoAccess?.password).toBe('PortfolioDemo2026!')
      for (const path of ['/', '/work?type=independent', `/work/${slug}`]) {
        const { html } = await renderPage(path)
        expect(html).toContain('Demo credentials')
        expect(html).toContain('Copy demo credentials')
        expect(html).toContain('PortfolioDemo2026!')
        expect(html).toContain(`href="${project.resource!.url}"`)
      }
      const { html } = await renderPage(`/work/${slug}`)
      if (slug === 'employee-self-assessment') expect(html).toContain('demo@example.com')
      else expect(html).toContain('no email is required')
    },
  )
  it('offers recovery for empty category/type combinations', async () => {
    const { html } = await renderPage('/work?category=mobile&type=independent')
    expect(html).toContain('No projects in this combination.')
    expect(html).toContain('Reset filters')
    expect(html).not.toContain('class="project-card')
  })
  it('marks only the selected case-study section for a direct section link', async () => {
    const { html } = await renderPage('/work/transport-mobile-maintenance#overview')
    const nav = html.match(/<nav class="case-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0]
    expect(nav).toBeDefined()
    expect(nav?.match(/aria-current="location"/g)).toHaveLength(1)
    expect(nav).toMatch(
      /<a(?=[^>]*href="\/work\/transport-mobile-maintenance#overview")(?=[^>]*case-nav-current)(?=[^>]*aria-current="location")[^>]*>/,
    )
    expect(nav?.match(/href="\/work\/transport-mobile-maintenance#/g)).toHaveLength(6)
  })
  it.each(['telemedicine-workflows', 'transport-mobile-maintenance', 'ai-sales-agent'])(
    'renders the structured contribution and conceptual flow for %s',
    async (slug) => {
      const { html } = await renderPage(`/work/${slug}`)
      const headings = [
        '01 / Problem',
        '02 / My contribution',
        '03 / Simplified flow',
        '04 / Decisions',
        '05 / Outcome',
      ]
      let previous = -1
      for (const heading of headings) {
        const position = html.indexOf(heading)
        expect(position).toBeGreaterThan(previous)
        previous = position
      }
      expect(html).toContain('<figure class="case-flow">')
      expect(html).toContain('aria-label="Simplified workflow"')
      expect(html).toContain('Supporting capabilities')
      expect(html).toContain('Technical rationale:')
      expect(html).toContain('does not imply sole ownership')
      if (slug === 'ai-sales-agent') {
        expect(html).toContain('after-hours freelance')
        expect(html).toContain('Python')
        expect(html).toContain('webhook')
        expect(html).toContain('not a completed or publicly deployed agent')
      }
    },
  )
  it('retains hotel and commerce contributions in the work archive', async () => {
    const { html } = await renderPage('/work')
    expect(html).toContain('/work/hotel-api-integration')
    expect(html).toContain('/work/ecommerce-maintenance')
  })
  it.each(publicProjects.map((project) => [project.slug, project.title]))(
    'renders the direct case-study route for %s',
    async (slug, title) => {
      const result = await renderPage(`/work/${slug}`)
      expect(result.title).toBe(`${title} · Nyein Chan Aung`)
      expect(result.html).toContain('Scope limitation')
      expect(result.html).not.toContain('404 / PAGE NOT FOUND')
      expect(result.html).not.toContain('Public product references')
      expect(result.html).not.toContain('Live Demo')
    },
  )
  it.each(['/does-not-exist', '/work/does-not-exist', '/work/booking-consistency-demo'])(
    'renders recovery for unavailable route %s',
    async (path) => {
      const { html } = await renderPage(path)
      expect(html).toContain('404 / PAGE NOT FOUND')
      expect(html).toContain('Back to home')
    },
  )
  it('resolves every internal link and fragment across the homepage, archive, and case studies', async () => {
    const pages = ['/', '/work', ...publicProjects.map((project) => `/work/${project.slug}`)]
    const rendered = new Map<string, string>()
    for (const path of pages) rendered.set(path, (await renderPage(path)).html)
    for (const [path, html] of rendered) {
      expect((html.match(/<h1(?: |>)/g) || []).length).toBe(1)
      for (const control of html.matchAll(/aria-controls="([^"]+)"/g)) {
        expect(html).toContain(`id="${control[1]}"`)
      }
      expect(html).not.toMatch(
        /Sayar\s?Wun|Padesar|Famous Traveller|Shwe Mandalar|BNF Express|JJ Express|Book Myanmar Hotels|GMBF|TBO|3\+ years/i,
      )
      for (const match of html.matchAll(/href="([^"]+)"/g)) {
        const href = match[1].replaceAll('&amp;', '&')
        expect(href).not.toBe('#')
        const url = new URL(href, `https://portfolio.test${path}`)
        if (url.origin !== 'https://portfolio.test') {
          expect(['https:', 'mailto:', 'tel:']).toContain(url.protocol)
          continue
        }
        if (url.pathname.startsWith('/cv/')) {
          expect(
            existsSync(new URL(`../public${decodeURIComponent(url.pathname)}`, import.meta.url)),
          ).toBe(true)
          continue
        }
        const destination = rendered.get(url.pathname)
        expect(destination, `${path} -> ${href}`).toBeDefined()
        if (url.hash)
          expect(destination, `${path} -> ${href}`).toContain(`id="${url.hash.slice(1)}"`)
      }
    }
  })
})
