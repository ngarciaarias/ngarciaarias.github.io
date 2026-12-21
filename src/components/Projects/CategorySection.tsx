// src/components/Projects/CategorySection.tsx
// One category on /projects: heading, description, grid of cards.
import ProjectCard from './ProjectCard'
import type { Category, Project } from '../../types/project'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import './ProjectsView.css'

interface CategorySectionProps {
  category: Category
  projects: Project[]
  isOpen: boolean
  onToggle: () => void
}

const CategorySection = ({ category, projects, isOpen, onToggle, }: CategorySectionProps) => {
  if (!projects.length) return null // hide empty categories

  // links button to the panel it controls (for screen readers)
  const panelId = 'category-panel-${category.id}'
  return (
    // id is the target for the jump-nav buttons on ProjectsPage.
    <section id={`category-${category.id}`} className='proj-category'>
      <h3 className='proj-category__title' data-animate='section-heading'>
        <button
          type = 'button'
          className='proj-categor__toggle'
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          >
            <ExpandMoreIcon
            className={`proj-category__chevron${isOpen ? ' is-open' : ''}`}
            aria-hidden='true'
          />
            <span>
            {category.label}
            <span className='proj-category__count'> ({projects.length})</span>
          </span>
          
          </button>
      </h3>
      {/* The panel stays in the DOM when collapsed (the `hidden` attribute only
          hides it), so GSAP can later animate it open and closed.
          ANIMATION HOOK: animate this panel's height in a gsap.context(). */}
      <div id={panelId} className='proj-category__panel' hidden={!isOpen}>
        <p className='proj-category__desc'>{category.description}</p>

        <div className='proj-grid' data-animate-group='cards'>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection