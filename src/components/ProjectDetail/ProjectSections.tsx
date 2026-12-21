// src/components/ProjectDetail/ProjectSections.tsx
// Small presentational sections for the detail page, kept in one file.
// Each one takes a `project` and renders nothing when its data is missing
// (per the conventions in projects.ts).
//
// ANIMATION HOOK: sections carry data-animate="..." so GSAP can target them,
// scoped by the gsap.context() in PageWrapper.
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../types/project'
import GitHubIcon from '@mui/icons-material/GitHub'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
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
/**
 * Chooses the icon for an external link from its `kind`.
 *  - "code"   -> GitHub logo (your repo links)
 *  - anything else (demo, article, video, project information)
 *               -> small arrow meaning "opens another website"
 * fontSize='inherit' makes the icon scale with the surrounding text.
 * aria-hidden hides the decorative icon from screen readers; the visually
 * hidden text added in ProjectLinks says "opens in a new tab" instead.
 */
const LinkIcon = ({ kind }: { kind: string }) =>
    kind === 'code' ? (
        <GitHubIcon className='proj-link__icon' fontSize='inherit' aria-hidden='true' />
    ) : (
        <OpenInNewIcon className='proj-link__icon' fontSize='inherit' aria-hidden='true' />
    )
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
                    <h3 className='proj-block__title proj-tools__title'>Tools</h3>
                    <ul className='proj-tags '>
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
                    <h3 className='proj-block__title proj-tools__title'>Links</h3>
                    <ul className='proj-links'>
                        {links.map((l) => (
                            <li key={l.url}>
                                {/* External: new tab; noopener protects against tab hijacking. */}
                                <a href={l.url} target='_blank' rel='noopener noreferrer' className='link'>
                                    {/* The GitHub logo goes before the text, the arrow after it. */}
                                    {l.kind === 'code' && <LinkIcon kind={l.kind} />}
                                    {l.label}
                                    {l.kind !== 'code' && <LinkIcon kind={l.kind} />}
                                    <span className='proj-sr-only'> (opens in a new tab)</span>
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

/** What I specifically did: each label is a subheader, each text a paragraph. */
export const ProjectContributions = ({ project }: SectionProps) => {
    if (!project.contributions.length) return null
    return (
        <section className='proj-block' data-animate='block'>
            <h3 className='proj-block__title'>My contributions</h3>
            <ul className='proj-contrib'>
                {project.contributions.map((c) => (
                    <li
                        key={`${c.label ?? ''}${c.text}`}
                        className='proj-contrib__item'
                        data-animate='step'
                    >
                        {/* h4 sits under the section's h3, so the heading order stays valid.
                Contributions with no label render as just a paragraph. */}
                        {c.label && <h4 className='proj-contrib__label'>{c.label}</h4>}
                        <p className='proj-contrib__text'>{c.text}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

/**
 * Interactive Figma prototype(s). Builds the embed URL from the plain share link.
 * Renders nothing when the project has no `embeds`.
 * ANIMATION HOOK: data-animate='embed'.
 */
export const ProjectEmbeds = ({ project }: SectionProps) => {
  if (!project.embeds?.length) return null

  return (
    <section className='proj-block' data-animate='block'>
      <h3 className='proj-block__title'>Interactive prototype</h3>

      {project.embeds.map((e) => (
        <figure key={e.url} className='proj-embed' data-animate='embed'
          style={{ maxWidth: e.maxWidth }}>
          <div className='proj-embed__frame'
            style={{ aspectRatio: e.aspectRatio ?? '16 / 10' }}>
            <iframe
              title={e.title}
              src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(e.url)}`}
              allowFullScreen
              loading='lazy'
            />
          </div>
          <figcaption>
            {e.title}.{' '}
            <a href={e.url} target='_blank' rel='noopener noreferrer' className='link'>
              Open in Figma
            </a>
          </figcaption>
        </figure>
      ))}
    </section>
  )
}


/**
 * Gallery: uniform thumbnail tiles. Clicking one opens a lightbox (full-size
 * view with previous/next, keyboard support and a close button).
 *
 * The lightbox is rendered inline, not through a portal, so it stays inside
 * the themed .app div. ANIMATION HOOK: data-animate='thumb' / 'lightbox'.
 */
export const ProjectMedia = ({ project }: SectionProps) => {
    const { media } = project

    // Index of the item open in the lightbox, or null when it is closed.
    const [openIndex, setOpenIndex] = useState<number | null>(null)
    const closeRef = useRef<HTMLButtonElement | null>(null)
    const isOpen = openIndex !== null

    const close = () => setOpenIndex(null)
    // Move by +1 / -1, wrapping around at both ends.
    const step = (delta: number) =>
        setOpenIndex((i) =>
            i === null ? null : (i + delta + media.length) % media.length
        )

    // While the lightbox is open: handle keys, lock page scroll, move focus into
    // it, and return focus to the clicked thumbnail on close.
    useEffect(() => {
        if (!isOpen) return undefined

        const trigger = document.activeElement as HTMLElement | null
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus()

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpenIndex(null)
            if (e.key === 'ArrowRight')
                setOpenIndex((i) => (i === null ? null : (i + 1) % media.length))
            if (e.key === 'ArrowLeft')
                setOpenIndex((i) =>
                    i === null ? null : (i - 1 + media.length) % media.length
                )
        }
        window.addEventListener('keydown', onKey)

        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = previousOverflow
            trigger?.focus()
        }
    }, [isOpen, media.length])

    // Hooks must run before this early return.
    if (!media.length) return null
    const current = openIndex !== null ? media[openIndex] : null

    return (
        <section className='proj-block' data-animate='block'>
            <h3 className='proj-block__title'>Gallery</h3>

            <div className='proj-gallery' data-animate-group='thumbs'>
                {media.map((m, i) => (
                    <button
                        key={m.src}
                        type='button'
                        className='proj-thumb'
                        data-animate='thumb'
                        aria-label={`View larger: ${m.alt}`}
                        onClick={() => setOpenIndex(i)}
                    >
                        {m.type === 'video' ? (
                            <>
                                {/* Preview frame only; the click is handled by the button. */}
                                <video src={m.src} muted preload='metadata' />
                                <span className='proj-thumb__play' aria-hidden='true'>
                                    ▶
                                </span>
                            </>
                        ) : (
                            <img src={m.src} alt={m.alt} loading='lazy' />
                        )}
                    </button>
                ))}
            </div>

            {current && (
                // Clicking the dark backdrop closes; clicks inside the content don't.
                <div
                    className='proj-lightbox'
                    role='dialog'
                    aria-modal='true'
                    aria-label={current.alt}
                    data-animate='lightbox'
                    onClick={close}
                >
                    <button
                        ref={closeRef}
                        type='button'
                        className='proj-lightbox__btn proj-lightbox__close'
                        aria-label='Close'
                        onClick={close}
                    >
                        ✕
                    </button>

                    {media.length > 1 && (
                        <button
                            type='button'
                            className='proj-lightbox__btn proj-lightbox__prev'
                            aria-label='Previous image'
                            onClick={(e) => {
                                e.stopPropagation()
                                step(-1)
                            }}
                        >
                            ‹
                        </button>
                    )}

                    <figure
                        className='proj-lightbox__content'
                        onClick={(e) => e.stopPropagation()}
                    >
                        {current.type === 'video' ? (
                            <video controls src={current.src} aria-label={current.alt} />
                        ) : (
                            <img src={current.src} alt={current.alt} />
                        )}
                        {current.caption && <figcaption>{current.caption}</figcaption>}
                    </figure>

                    {media.length > 1 && (
                        <button
                            type='button'
                            className='proj-lightbox__btn proj-lightbox__next'
                            aria-label='Next image'
                            onClick={(e) => {
                                e.stopPropagation()
                                step(1)
                            }}
                        >
                            ›
                        </button>
                    )}
                </div>
            )}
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