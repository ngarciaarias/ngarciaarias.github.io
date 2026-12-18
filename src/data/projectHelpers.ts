// src/data/projectHelpers.ts
// Sorting, grouping and lookup helpers. These replace the helper functions that
// used to sit at the bottom of projects.js (delete those from projects.ts).

import { projects, categories, projectTypes } from './projects'
import type { Category, Project } from '../types/project'

/**
 * True when a value is real, displayable text. Rejects null, undefined, empty
 * or whitespace-only strings and the literal "TODO" placeholder, so unfinished
 * fields never render as blank blocks. The `value is string` return type is a
 * "type guard": after `if (hasText(x))`, TypeScript knows x is a string.
 */
export const hasText = (value: string | null | undefined): value is string =>
  typeof value === 'string' &&
  value.trim() !== '' &&
  value.trim().toUpperCase() !== 'TODO'

/**
 * Sort by `order`, with null orders LAST (a plain `a.order - b.order` treats
 * null as 0 and would put them first). Ties fall back to title.
 */
const byOrder = (a: Project, b: Project): number => {
  const ao = a.order ?? Number.POSITIVE_INFINITY
  const bo = b.order ?? Number.POSITIVE_INFINITY
  if (ao !== bo) return ao < bo ? -1 : 1
  return a.title.localeCompare(b.title)
}

/** All projects, sorted. Copies the array first so the source isn't mutated. */
export const getSortedProjects = (): Project[] => [...projects].sort(byOrder)

/** Featured projects only (shown on the home page). */
export const getFeaturedProjects = (): Project[] =>
  getSortedProjects().filter((p) => p.featured)

/** Projects belonging to one category id. */
export const getProjectsByCategory = (categoryId: string): Project[] =>
  getSortedProjects().filter((p) => p.category === categoryId)

/** Categories sorted by their `order` field. */
export const getSortedCategories = (): Category[] =>
  [...categories].sort((a, b) => a.order - b.order)

/** One project by id, or undefined if the id doesn't exist. */
export const getProjectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id)

/** Display label for a project's type ("Paid role", "Academic", ...). */
export const getTypeLabel = (project: Project): string =>
  projectTypes[project.type]?.label ?? ''

/** Neighbours in sorted order, for the previous/next links (no wrap-around). */
export const getAdjacentProjects = (
  id: string
): { prev?: Project; next?: Project } => {
  const sorted = getSortedProjects()
  const i = sorted.findIndex((p) => p.id === id)
  if (i === -1) return {}
  return { prev: sorted[i - 1], next: sorted[i + 1] }
}