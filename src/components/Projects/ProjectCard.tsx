// src/components/Projects/ProjectCard.tsx
// Reusable card used on the home page and /projects. The whole card is a link
// to the project's detail page.
//
// ANIMATION HOOK: data-animate='card' is the GSAP target (stagger, ScrollTrigger,
// Flip). Keep cards as direct children of their grid, keyed by project id.
import { Link } from 'react-router-dom'
import type { Project } from '../../types/project'
import { getTypeLabel, hasText } from '../../data/projectHelpers'

interface ProjectCardProps {
  project: Project
}

const MAX_TOOLS = 4 // keep cards compact; the detail page shows all tools

const ProjectCard = ({ project }: ProjectCardProps) => {
  // Cover image = first image flagged isCover. None yet => placeholder.
  const cover = project.media.find((m) => m.type === 'image' && m.isCover)
  const initials = project.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

  return (
    <Link
      to={`/projects/${project.id}`}
      className='proj-card'
      data-animate='card'
    >
      {cover ? (
        <img className='proj-card__cover' src={cover.src} alt={cover.alt} />
      ) : (
        <div className='proj-card__cover proj-card__cover--placeholder' aria-hidden='true'>
          {initials}
        </div>
      )}

      <div className='proj-card__body'>
        <span className='proj-badge'>{getTypeLabel(project)}</span>
        <h3 className='proj-card__title'>{project.title}</h3>

        {/* Skipped if the tagline is null/empty/"TODO". */}
        {hasText(project.tagline) && (
          <p className='proj-card__tagline'>{project.tagline}</p>
        )}

        {project.tools.length > 0 && (
          <ul className='proj-tags'>
            {project.tools.slice(0, MAX_TOOLS).map((tool) => (
              <li key={tool} className='proj-tag'>
                {tool}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}

export default ProjectCard