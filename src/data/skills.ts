// src/data/skills.ts
// All skills, grouped by type. This replaces the flat `skills` array in
// portfolio.js. To add a skill, add one string to the right group's list.

/** The only allowed group ids. A typo here becomes a compile error. */
export type SkillCategory =
  | 'language'
  | 'framework'
  | 'library'
  | 'tools'
  | 'database'
  | 'soft'

export interface SkillGroup {
  id: SkillCategory
  label: string // heading shown on the site
  order: number // display order, lowest first
  display: 'pills' | 'list' // pills for technical skills, plain list for soft skills
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'language',
    label: 'Programming languages',
    order: 1,
    display: 'pills',
    skills: ['Python', 'Java', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL', 'C/C++', 'R'],
  },
  {
    id: 'framework',
    label: 'Frameworks',
    order: 2,
    display: 'pills',
    skills: ['React', 'Spring Boot', 'Mocha'],
  },
  {
    id: 'library',
    label: 'Libraries',
    order: 3,
    display: 'pills',
    skills: ['JavaParser', 'ANTLR'],
  },
  {
    id: 'tools',
    label: 'Tools & infrastructure',
    order: 4,
    display: 'pills',
    skills: ['Git/GitHub', 'Linux', 'Docker', 'CI/CD', 'Figma', 'FME', 'ArcGIS Pro'],
  },
  {
    id: 'database',
    label: 'Databases',
    order: 5,
    display: 'pills',
    skills: ['PostgreSQL/PostGIS', 'Microsoft SQL Server', 'Oracle'],
  },
  {
    id: 'soft',
    label: 'Soft skills',
    order: 6,
    display: 'list',
    skills: [
      'Technical writing',
      'Communication & collaboration',
      'Leadership & organization',
      'Conflict resolution',
      'Teaching & mentoring',
    ],
  },
]

/** True when at least one group has skills (used by the Navbar). */
export const hasSkills = (): boolean => skillGroups.some((g) => g.skills.length > 0)