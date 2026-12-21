// src/pages/ProjectDetailPage.tsx
// One project, looked up from the :id in the URL (/projects/:id).
import { useParams } from 'react-router-dom'
import PageWrapper from '../components/Layout/PageWrapper'
import NotFoundPage from './NotFoundPage'
import {
  ProjectHero,
  ProjectHighlight,
  ProjectAbout,
  ProjectProcess,
  ProjectContributions,
  ProjectLinks,
  ProjectMedia,
  ProjectEmbeds,
  ProjectNav,
} from '../components/ProjectDetail/ProjectSections'
import { getProjectById } from '../data/projectHelpers'

const ProjectDetailPage = () => {
  // useParams values may be undefined, so we type and check them.
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined

  // Bad id => friendly fallback instead of a crash.
  if (!project) return <NotFoundPage />

  return (
    <PageWrapper className='section proj-detail'>
      {/* Order: hero, highlight,links,  about, process, contributions, media, prev/next */}
      <ProjectHero project={project} />
      <ProjectHighlight project={project} />
      <ProjectLinks project={project} />
      <ProjectAbout project={project} />
      <ProjectProcess project={project} />
      <ProjectContributions project={project} />
      <ProjectEmbeds project={project} />
      <ProjectMedia project={project} />
      <ProjectNav project={project} />
    </PageWrapper>
  )
}

export default ProjectDetailPage