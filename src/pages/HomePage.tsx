// src/pages/HomePage.tsx
// The original single-page content. Only change: the old <Projects /> is
// replaced by <ProjectsPreview /> (featured projects from projects.ts).
import About from '../components/About/About'
import Skills from '../components/Skills/Skills'
import Contact from '../components/Contact/Contact'
import ProjectsPreview from '../components/Projects/ProjectsPreview'
import PageWrapper from '../components/Layout/PageWrapper'

const HomePage = () => (
  <PageWrapper>
    <About />
    <ProjectsPreview />
    <Skills />
    <Contact />
  </PageWrapper>
)

export default HomePage