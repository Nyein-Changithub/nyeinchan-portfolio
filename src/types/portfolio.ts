export type Category = 'backend' | 'mobile' | 'integrations'
export type ProjectType = 'professional' | 'demo'
export interface TechnicalNote {
  title: string
  confirmed: string
  limitation: string
}
export interface Project {
  slug: string
  title: string
  shortTitle: string
  type: ProjectType
  categories: Category[]
  domain: string
  status: 'Ongoing in CV' | 'Contribution' | 'Planned'
  evidence: 'cv_reported' | 'proposed_not_built'
  featured: boolean
  visual: 'health' | 'transport' | 'hotel' | 'commerce' | 'lab'
  summary: string
  context: string
  role: string
  contributions: string[]
  overview: string[]
  technicalNotes: TechnicalNote[]
  stack: string[]
  outcome: string
  repository: string | null
  liveDemo: string | null
  publicReferences: { label: string; url: string }[]
  disclosure: string
}
