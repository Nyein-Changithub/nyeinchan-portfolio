import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App.vue'
import { profile } from '../src/data/portfolio'
import HomeView from '../src/views/HomeView.vue'
import WorkView from '../src/views/WorkView.vue'
import CaseStudyView from '../src/views/CaseStudyView.vue'
import NotFoundView from '../src/views/NotFoundView.vue'

// Render-only checks: no SSR runtime is shipped or required in production.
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
  return renderToString(app)
}

const originalCvUrl = profile.cvUrl
afterEach(() => {
  profile.cvUrl = originalCvUrl
  vi.unstubAllGlobals()
})

describe('public page rendering', () => {
  it('shows professional featured work and honest contact/CV actions on the homepage', async () => {
    profile.cvUrl = null
    const html = await renderPage('/')
    expect(html).toContain('Backend &amp; Mobile Application Developer')
    expect(html).toContain('Request CV')
    expect(html).toContain('Compose email')
    expect(html).toContain('Nothing is submitted or stored')
    expect(html).not.toContain('/work/booking-consistency-demo')
  })

  it('offers direct view and download links when a public CV is configured', async () => {
    profile.cvUrl = '/cv/nyein-chan-aung-cv.pdf'
    const html = await renderPage('/')
    expect(html).toContain('View CV (PDF)')
    expect(html).toContain('Download CV')
    expect(html).toContain('href="/cv/nyein-chan-aung-cv.pdf"')
    expect(html).toContain('download')
    expect(html).not.toContain('Request CV')
  })

  it('renders the empty state for a shared mobile/demo filter combination', async () => {
    const html = await renderPage('/work?category=mobile&type=demo')
    expect(html).toContain('No projects in this combination.')
    expect(html).toContain('Reset filters')
    expect(html).not.toContain('class="project-card"')
  })

  it('keeps the professional case study scope limitations visible on direct URLs', async () => {
    const html = await renderPage('/work/telemedicine-workflows')
    expect(html).toContain('NOT DETAILED IN THE CV')
    expect(html).toContain('race-condition implementation details are not specified')
    expect(html).toContain('not a verified internal architecture diagram')
    expect(html).not.toContain('Live demo')
  })

  it('marks proposed approaches as a plan and does not offer nonexistent repository links', async () => {
    const html = await renderPage('/work/booking-consistency-demo')
    expect(html).toContain('A plan, not a shipped system.')
    expect(html).toContain('PLANNED VERIFICATION')
    expect(html).not.toContain('Repository ')
    expect(html).not.toContain('Live demo')
  })

  it.each(['/does-not-exist', '/work/does-not-exist'])(
    'renders recovery navigation for %s',
    async (path) => {
      const html = await renderPage(path)
      expect(html).toContain('404 / PAGE NOT FOUND')
      expect(html).toContain('Back to home')
      expect(html).toContain('href="/work"')
    },
  )
})
