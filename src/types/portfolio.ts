export type Category = 'backend' | 'frontend' | 'mobile' | 'integrations'
export type ProjectType = 'professional' | 'independent' | 'planned'
export interface TechnicalNote {
  title: string
  confirmed: string
  limitation: string
  rationale?: string
}
export interface Project {
  slug: string
  title: string
  shortTitle: string
  type: ProjectType
  independentKind?:
    | 'Independent Library / Package'
    | 'Independent Application'
    | 'Engineering Writing'
    | 'Independent Frontend Project'
  published: boolean
  categories: Category[]
  domain: string
  status: 'Ongoing in CV' | 'Contribution' | 'Published' | 'Planned'
  evidence: 'cv_reported' | 'repository_demonstrated' | 'proposed_not_built'
  featured: boolean
  visual: 'health' | 'transport' | 'hotel' | 'commerce' | 'lab' | 'integration'
  summary: string
  context: string
  role: string
  cardHighlights: string[]
  contributions: string[]
  overview: string[]
  flow?: {
    caption: string
    steps: { title: string; detail: string }[]
    supporting: { title: string; detail: string }[]
  }
  technicalNotes: TechnicalNote[]
  stack: string[]
  outcome: string
  repository: string | null
  liveDemo: string | null
  resource?: { label: string; url: string; note: string }
  demoAccess?: { email?: string; password: string; note: string }
  disclosure: string
}
