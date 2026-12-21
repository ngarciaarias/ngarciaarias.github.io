// src/types/project.ts
// Shared TypeScript types describing the shape of the data in data/projects.ts.
//
// TS BASICS USED HERE
//   interface   - describes an object's shape (which keys it has, and their types)
//   string|null - "a string OR null". TypeScript forces us to handle the null
//                 case before using the value, which prevents blank/broken UI.
//   field?: T   - an optional key that may be missing entirely.
//   Type | Type - a "union": the value must be one of the listed options.

/** The only allowed values for a project's `type` field. */
export type ProjectType = 'paid' | 'academic' | 'personal' | 'other'

export interface ProjectDates {
  start: string | null // ISO "YYYY-MM", used for sorting
  end: string | null
  display: string | null // human-readable, e.g. "Jan 2026 – Apr 2026"
}

export interface Contribution {
  label?: string // optional bold lead-in
  text: string
}

export interface ProcessStep {
  step: number
  title: string
  text: string
}

export interface ProjectLink {
  label: string
  url: string | null // null = "not available yet"; the UI skips these
  kind: string // e.g. "demo", "code", "article"
}

export interface MediaItem {
  type: 'image' | 'video'
  src: string
  alt: string
  caption?: string
  isCover?: boolean // true => used as the card/hero image
}

export interface Highlight {
  label: string
  text: string | null
}

export interface Category {
  id: string
  label: string
  description: string
  order: number
}

export interface ProjectEmbed {
  title: string, //an accesible name for the iframe
  url: string, // the Figma share link
  aspectRatio?: string, // CSS ratio, ex: 16/10 for default or 9/16 for phones
  maxWidth?: string // optional
}
export interface Project {
  id: string // used in the URL: /projects/:id
  title: string
  tagline: string | null
  category: string // matches a Category id
  featured: boolean
  order: number | null // null sorts last (see projectHelpers.ts)

  type: ProjectType
  typeNote: string | null
  organization: string
  role: string | null
  teamSize: number | null
  dates: ProjectDates

  tools: string[]
  about: string[]
  highlight: Highlight | null
  contributions: Contribution[]
  process: ProcessStep[] | null
  links: ProjectLink[]
  media: MediaItem[]
  embeds?: ProjectEmbed[]
}