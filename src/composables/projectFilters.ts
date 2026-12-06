import type { Project } from '../types/portfolio'

export const categories = ['all', 'backend', 'frontend', 'mobile', 'integrations'] as const
export const projectTypes = ['all', 'professional', 'independent', 'planned'] as const
export type CategoryFilter = (typeof categories)[number]
export type TypeFilter = (typeof projectTypes)[number]
export function normalizeCategory(value: unknown): CategoryFilter {
  return categories.includes(value as CategoryFilter) ? (value as CategoryFilter) : 'all'
}
export function normalizeType(value: unknown): TypeFilter {
  return projectTypes.includes(value as TypeFilter) ? (value as TypeFilter) : 'all'
}
export function filterProjects(items: Project[], category: CategoryFilter, type: TypeFilter) {
  return items.filter(
    (project) =>
      project.published &&
      project.type !== 'planned' &&
      (category === 'all' || project.categories.includes(category)) &&
      (type === 'all' || project.type === type),
  )
}
