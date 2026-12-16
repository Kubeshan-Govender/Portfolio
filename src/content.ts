import raw from './content.json'

export type LevelStatus = 'done' | 'current' | 'next'

export interface Level {
  kind: string
  title: string
  sub: string
  dates: string
  desc: string
  skills: string[]
  status: LevelStatus
}

export interface Project {
  title: string
  desc: string
  tags: string[]
  image: string
  demo: string
  repo: string
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Certificate {
  title: string
  sub: string
  file: string
  verify?: string
}

export interface CertificationGroup {
  issuer: string
  note: string
  /** Show this many items, with the rest behind a "Show all" toggle. */
  collapse?: number
  items: Certificate[]
}

export interface Highlight {
  value: string
  label: string
}

export const content = raw as Omit<typeof raw, 'levels' | 'certifications'> & {
  levels: Level[]
  certifications: CertificationGroup[]
}
export const { person, copy } = content
export const levels: Level[] = content.levels
export const projects: Project[] = content.projects
export const skills: SkillGroup[] = content.skills
export const certifications: CertificationGroup[] = content.certifications
export const highlights: Highlight[] = content.highlights

/** Replace {key} tokens in a copy string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}

/** True when a content field still holds a "[placeholder]" or is empty. */
export const isUnset = (value: string | undefined) => !value || /^\[.*\]$/.test(value.trim())

/** Resolve a site-relative asset path (e.g. "assets/cv.pdf") against Vite's base URL. */
export function asset(path: string): string {
  if (/^(https?:|mailto:|data:)/.test(path)) return path
  return encodeURI(import.meta.env.BASE_URL + path.replace(/^\//, ''))
}
