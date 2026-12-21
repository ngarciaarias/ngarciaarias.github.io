// src/pages/ProjectsPage.tsx
// Standalone page: every project, grouped into category sections.
import {useState} from 'react'
import PageWrapper from '../components/Layout/PageWrapper'
import CategorySection from '../components/Projects/CategorySection'
import { getSortedCategories, getProjectsByCategory } from '../data/projectHelpers'

const ProjectsPage = () => {
  // Build [category, its projects] pairs; drop categories with no projects.
  const groups = getSortedCategories()
    .map((category) => ({ category, items: getProjectsByCategory(category.id) }))
    .filter((g) => g.items.length > 0)

  // Ids of the categories that are currently open. A Set makes "is it open?"
  // and add/remove simple. All categories start open; to start them collapsed,
  // change the initial value to `new Set()`.
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(groups.map((g) => g.category.id))
  )

    // Open if closed, close if open. We copy the Set because React only
  // re-renders when state is replaced, not when the old Set is mutated.
  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })


  // Smooth-scroll to a category. We use buttons, NOT "#id" links, because
  // HashRouter would read "#id" as a route change.
  const jumpTo = (id: string) => {
     setOpenIds((prev) => new Set(prev).add(id))
    requestAnimationFrame(() =>
      document
        .getElementById(`category-${id}`)
        ?.scrollIntoView({ behavior: 'smooth' })
    )
  }
    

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
        <CategorySection
          key={category.id}
          category={category}
          projects={items}
          isOpen={openIds.has(category.id)}
          onToggle={() => toggle(category.id)}
        />
      ))}
    </PageWrapper>
  )
}

export default ProjectsPage