// src/components/ProjectDetail/ProjectSections.tsx
// Small presentational sections for the detail page, kept in one file.
// Each one takes a `project` and renders nothing when its data is missing
// (per the conventions in projects.ts).
//
// ANIMATION HOOK: sections carry data-animate="..." so GSAP can target them,
// scoped by the gsap.context() in PageWrapper.
import { Link } from 'react-router-dom'
import type { Project } from '../../types/project'
import {
  getTypeLabel,
  hasText,
  getAdjacentProjects,
} from '../../data/projectHelpers'
import '../Projects/ProjectsView.css'

interface SectionProps {
  project: Project
}

/** Title, tagline, and key facts (type, org, role, team size, dates). */
export const ProjectHero = ({ project }: SectionProps) => {
  // Build the facts list; only include facts that exist.
  const facts: string[] = [
    getTypeLabel(project),
    project.organization,
    project.role ?? '',
    project.teamSize ? `Team of ${project.teamSize}` : '',
    project.dates.display ?? '',
  ].filter(hasText)

  return (
    <header className='proj-hero' data-animate='hero'>
      <Link to='/projects' className='link'>
        Back to projects
      </Link>
      <h2 className='proj-hero__title'>{project.title}</h2>
      {hasText(project.tagline) && (
        <p className='proj-hero__tagline'>{project.tagline}</p>
      )}
      {hasText(project.typeNote) && (
        <p className='proj-hero__note'>{project.typeNote}</p>
      )}
      <ul className='proj-facts'>
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </header>
  )
}

/** Callout for the headline result. Hidden until `highlight.text` is filled in. */
export const ProjectHighlight = ({ project }: SectionProps) => {
  const { highlight } = project
  if (!highlight || !hasText(highlight.text)) return null
  return (
    <aside className='proj-highlight' data-animate='block'>
      <strong>{highlight.label}: </strong>
      {highlight.text}
    </aside>
  )
}
/** Tools used + external links. Links with a null url are skipped. */
export const ProjectLinks = ({ project }: SectionProps) => {
  // The `link is ...` type guard tells TS that url is a string afterwards.
  const links = project.links.filter(
    (l): l is typeof l & { url: string } => hasText(l.url)
  )
  if (!project.tools.length && !links.length) return null

  return (
    <section className='proj-block' data-animate='block'>
      {project.tools.length > 0 && (
        <>
          <h3 className='proj-block__title'>Tools</h3>
          <ul className='proj-tags'>
            {project.tools.map((t) => (
              <li key={t} className='proj-tag'>
                {t}
              </li>
            ))}
          </ul>
        </>
      )}
      {links.length > 0 && (
        <>
          <h3 className='proj-block__title'>Links</h3>
          <ul className='proj-links'>
            {links.map((l) => (
              <li key={l.url}>
                {/* External: new tab; noopener protects against tab hijacking. */}
                <a href={l.url} target='_blank' rel='noopener noreferrer' className='link'>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

/** Overview paragraphs (empty strings are filtered out). */
export const ProjectAbout = ({ project }: SectionProps) => {
  const paragraphs = project.about.filter(hasText)
  if (!paragraphs.length) return null
  return (
    <section className='proj-block' data-animate='block'>
      <h3 className='proj-block__title'>About</h3>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </section>
  )
}

/** Ordered steps. Only projects with a `process` array render this. */
export const ProjectProcess = ({ project }: SectionProps) => {
  if (!project.process?.length) return null
  return (
    <section className='proj-block' data-animate='block'>
      <h3 className='proj-block__title'>Process</h3>
      <ol className='proj-steps'>
        {project.process.map((s) => (
          <li key={s.step} className='proj-steps__item' data-animate='step'>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** What I specifically did, with an optional bold label per item. */
export const ProjectContributions = ({ project }: SectionProps) => {
  if (!project.contributions.length) return null
  return (
    <section className='proj-block' data-animate='block'>
      <h3 className='proj-block__title'>My contributions</h3>
      <ul className='proj-contrib'>
        {project.contributions.map((c) => (
          <li key={`${c.label ?? ''}${c.text}`} data-animate='step'>
            {c.label && <strong>{c.label}. </strong>}
            {c.text}
          </li>
        ))}
      </ul>
    </section>
  )
}



/** Gallery. Renders nothing until `media` has items. */
export const ProjectMedia = ({ project }: SectionProps) => {
  if (!project.media.length) return null
  return (
    <section className='proj-block' data-animate='block'>
      <h3 className='proj-block__title'>Gallery</h3>
      <div className='proj-gallery'>
        {project.media.map((m) => (
          <figure key={m.src} className='proj-gallery__item' data-animate='media'>
            {m.type === 'video' ? (
              <video controls src={m.src} aria-label={m.alt} />
            ) : (
              <img src={m.src} alt={m.alt} />
            )}
            {m.caption && <figcaption>{m.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Previous / next project links (sorted order, no wrap-around). */
export const ProjectNav = ({ project }: SectionProps) => {
  const { prev, next } = getAdjacentProjects(project.id)
  if (!prev && !next) return null
  return (
    <nav className='proj-pager' aria-label='More projects'>
      {prev ? (
        <Link to={`/projects/${prev.id}`} className='link'>
          Previous: {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={`/projects/${next.id}`} className='link'>
          Next: {next.title}
        </Link>
      )}
    </nav>
  )
}