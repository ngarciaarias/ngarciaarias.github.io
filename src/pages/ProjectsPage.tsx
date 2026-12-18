// src/pages/ProjectsPage.tsx
// Standalone page: every project, grouped into category sections.
import PageWrapper from '../components/Layout/PageWrapper'
import CategorySection from '../components/Projects/CategorySection'
import { getSortedCategories, getProjectsByCategory } from '../data/projectHelpers'

const ProjectsPage = () => {
  // Build [category, its projects] pairs; drop categories with no projects.
  const groups = getSortedCategories()
    .map((category) => ({ category, items: getProjectsByCategory(category.id) }))
    .filter((g) => g.items.length > 0)

  // Smooth-scroll to a category. We use buttons, NOT "#id" links, because
  // HashRouter would read "#id" as a route change.
  const jumpTo = (id: string) =>
    document
      .getElementById(`category-${id}`)
      ?.scrollIntoView({ behavior: 'smooth' })

  return (
    <PageWrapper className='section'>
      <h2 className='section__title' data-animate='section-heading'>
        Projects
      </h2>

      {/* Jump navigation (only useful with 2+ categories) */}
      {groups.length > 1 && (
        <nav className='proj-jump' aria-label='Project categories'>
          {groups.map(({ category }) => (
            <button
              key={category.id}
              type='button'
              className='proj-jump__btn'
              onClick={() => jumpTo(category.id)}
            >
              {category.label}
            </button>
          ))}
        </nav>
      )}

      {groups.map(({ category, items }) => (
        <CategorySection key={category.id} category={category} projects={items} />
      ))}
    </PageWrapper>
  )
}

export default ProjectsPage