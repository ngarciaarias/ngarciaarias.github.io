// src/components/Projects/ProjectsPreview.tsx
// Home-page section: featured projects + a link to the full /projects page.
// Replaces the template's <Projects /> (old files can be deleted when ready).
import { Link } from 'react-router-dom'
import ProjectCard from './ProjectCard'
import { getFeaturedProjects } from '../../data/projectHelpers'
import './ProjectsView.css'

const ProjectsPreview = () => {
  const featured = getFeaturedProjects()
  if (!featured.length) return null

  return (
    <section id='projects' className='section'>
      <h2 className='section__title' data-animate='section-heading'>
        Projects
      </h2>

      <div className='proj-grid' data-animate-group='cards'>
        {featured.map((project) => (
          // Stable key (project id) so React never remounts cards between
          // renders; the template's uniqid() keys would break GSAP state.
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className='proj-center'>
        <Link to='/projects' className='btn btn--outline'>
          View more projects
        </Link>
      </div>
    </section>
  )
}

export default ProjectsPreview