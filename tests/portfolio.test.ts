import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import {
  contributionDisclaimer,
  experience,
  projects,
  projectLabels,
  profile,
  publicProjects,
} from '../src/data/portfolio'
import { filterProjects, normalizeCategory, normalizeType } from '../src/composables/projectFilters'

describe('shareable project filters', () => {
  it('combines category and publication type', () => {
    expect(
      filterProjects(projects, 'mobile', 'professional').map((project) => project.slug),
    ).toEqual(['telemedicine-workflows', 'transport-mobile-maintenance', 'ecommerce-maintenance'])
    expect(
      filterProjects(projects, 'frontend', 'independent').map((project) => project.slug),
    ).toEqual([
      'employee-self-assessment',
      'flutter-engineering-guide',
      'qr-vcard',
      'developer-portfolio',
    ])
    expect(filterProjects(projects, 'mobile', 'independent')).toEqual([])
    expect(
      filterProjects(projects, 'frontend', 'professional').map((project) => project.slug),
    ).toEqual(['transport-mobile-maintenance', 'hotel-api-integration', 'ecommerce-maintenance'])
  })
  it('excludes unpublished and planned entries even when a draft is accidentally supplied', () => {
    const draft = { ...projects[0], published: false }
    const planned = { ...projects[0], type: 'planned' as const, published: true, featured: true }
    expect(filterProjects([draft, planned], 'all', 'all')).toEqual([])
  })
  it('normalizes absent, repeated, legacy, and unknown URL filters', () => {
    for (const value of [undefined, null, 'invalid', ['backend', 'mobile'], 'demo']) {
      expect(normalizeCategory(value)).toBe('all')
      expect(normalizeType(value)).toBe('all')
    }
    expect(normalizeCategory('frontend')).toBe('frontend')
    expect(normalizeType('independent')).toBe('independent')
    expect(normalizeType('planned')).toBe('planned')
  })
})

describe('public content boundaries', () => {
  it('keeps evidence, publication labels, and contribution scope distinct', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length)
    expect(Object.values(projectLabels)).toEqual([
      'Professional Contribution',
      'Independent Portfolio Project',
      'Planned Technical Experiment',
    ])
    for (const project of publicProjects) {
      expect(project.type).not.toBe('planned')
      expect(project.published).toBe(true)
      expect(project.technicalNotes.length).toBeGreaterThan(0)
      expect(project.cardHighlights.length).toBeGreaterThanOrEqual(2)
      expect(project.cardHighlights.length).toBeLessThanOrEqual(4)
      if (project.type === 'professional') {
        expect(project.evidence).toBe('cv_reported')
        expect(project.disclosure).toBe(contributionDisclaimer)
        expect(project.stack).not.toContain('Vue.js')
        expect(project.repository).toBeNull()
        expect(project.liveDemo).toBeNull()
      } else expect(project.evidence).toBe('repository_demonstrated')
    }
    const featured = publicProjects.filter((project) => project.featured)
    expect(featured.length).toBe(3)
    expect(featured.map((project) => project.slug)).toEqual([
      'telemedicine-workflows',
      'transport-mobile-maintenance',
      'ai-sales-agent',
    ])
    expect(featured.length).toBeLessThanOrEqual(3)
    expect(featured.every((project) => project.type === 'professional')).toBe(true)
  })
  it('removes client and product identities from every project field and employment entry', () => {
    const copy = JSON.stringify({ projects, experience })
    expect(copy).not.toMatch(
      /Sayar\s?Wun|Padesar|Famous Traveller|Shwe Mandalar|BNF Express|JJ Express|Book Myanmar Hotels|GMBF|TBO|shwemandalarexpress|famoustravellerinternational|bnfexpress/i,
    )
    const professionalCopy = JSON.stringify(
      projects.filter((project) => project.type === 'professional'),
    )
    expect(professionalCopy).not.toMatch(/https?:\/\//)
    expect(projects.find((project) => project.slug === 'developer-portfolio')?.repository).toBe(
      'https://github.com/Nyein-Changithub/nyeinchan-portfolio',
    )
    expect(projects.some((project) => project.slug === 'booking-consistency-demo')).toBe(false)
  })
  it('links only to a real PDF in the public directory', () => {
    expect(profile.cvUrl).toMatch(/^\/cv\/[^/]+\.pdf$/i)
    const path = new URL(`../public${profile.cvUrl}`, import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(readFileSync(path).subarray(0, 5).toString()).toBe('%PDF-')
    if (profile.portraitUrl) {
      expect(profile.portraitUrl).toMatch(/^\/profile\/portrait\.(webp|avif|jpe?g|png)$/)
      expect(existsSync(new URL(`../public${profile.portraitUrl}`, import.meta.url))).toBe(true)
    }
    expect(profile.github).toBe('https://github.com/Nyein-Changithub')
  })
})
