import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { projects, profile } from '../src/data/portfolio'
import { filterProjects, normalizeCategory, normalizeType } from '../src/composables/projectFilters'

describe('shareable project filters', () => {
  it('combines category and project type rather than mixing their results', () => {
    expect(
      filterProjects(projects, 'mobile', 'professional').map((project) => project.slug),
    ).toEqual(['telemedicine-workflows', 'transport-mobile-maintenance', 'ecommerce-maintenance'])
    expect(filterProjects(projects, 'mobile', 'demo')).toEqual([])
    expect(filterProjects(projects, 'backend', 'demo').map((project) => project.slug)).toEqual([
      'booking-consistency-demo',
    ])
  })
  it('handles absent, repeated, and unknown URL filter values safely', () => {
    for (const value of [undefined, null, 'invalid', ['backend', 'mobile']]) {
      expect(normalizeCategory(value)).toBe('all')
      expect(normalizeType(value)).toBe('all')
    }
    expect(normalizeCategory('backend')).toBe('backend')
    expect(normalizeType('demo')).toBe('demo')
  })
})

describe('honest public content', () => {
  it('keeps unique case study URLs and planned work distinct from CV-reported work', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length)
    for (const project of projects) {
      expect(project.categories.length).toBeGreaterThan(0)
      expect(project.technicalNotes.length).toBeGreaterThan(0)
      if (project.type === 'demo') {
        expect(project.status).toBe('Planned')
        expect(project.evidence).toBe('proposed_not_built')
        expect(project.repository).toBeNull()
        expect(project.liveDemo).toBeNull()
        expect(project.featured).toBe(false)
      } else {
        expect(project.evidence).toBe('cv_reported')
        for (const note of project.technicalNotes) expect(note.limitation).toContain('CV')
      }
    }
  })
  it('only offers CV downloads for a PDF present in the public directory', () => {
    if (profile.cvUrl) {
      expect(profile.cvUrl).toMatch(/^\/cv\/[^/]+\.pdf$/i)
      expect(existsSync(new URL(`../public${profile.cvUrl}`, import.meta.url))).toBe(true)
    }
    expect(profile.github).toBe('https://github.com/Nyein-Changithub')
  })
})
