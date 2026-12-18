// src/components/Projects/CategorySection.tsx
// One category on /projects: heading, description, grid of cards.
import ProjectCard from './ProjectCard'
import type { Category, Project } from '../../types/project'
import './ProjectsView.css'

interface CategorySectionProps {
  category: Category
  projects: Project[]
}

const CategorySection = ({ category, projects }: CategorySectionProps) => {
  if (!projects.length) return null // hide empty categories

  return (
    // id is the target for the jump-nav buttons on ProjectsPage.
    <section id={`category-${category.id}`} className='proj-category'>
      <h3 className='proj-category__title' data-animate='section-heading'>
        {category.label}
      </h3>
      <p className='proj-category__desc'>{category.description}</p>

      <div className='proj-grid' data-animate-group='cards'>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default CategorySection