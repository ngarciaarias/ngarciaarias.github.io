// src/components/Skills/Skills.tsx
// Skills grouped by type. Each group has a heading, an accent color (via the
// `skills__group--<id>` class) and either pills or a plain list.
//
// ANIMATION HOOK: data-animate='skill-group' on each group and
// data-animate='skill' on each item. Keys are stable (group id / skill name),
// unlike the template's uniqid() keys, so GSAP state survives re-renders.
import { skillGroups } from '../../data/skills'
import './Skills.css'

const Skills = () => {
  // Sort by `order` and hide empty groups. Copy first so the source isn't mutated.
  const groups = [...skillGroups]
    .filter((g) => g.skills.length > 0)
    .sort((a, b) => a.order - b.order)

  if (!groups.length) return null

  return (
    // id='skills' is the target of the navbar's "Skills" link.
    <section className='section skills' id='skills'>
      <h2 className='section__title' data-animate='section-heading'>
        Skills
      </h2>

      <div className='skills__groups' data-animate-group='skill-groups'>
        {groups.map((group) => (
          <div
            key={group.id}
            className={`skills__group skills__group--${group.id}`}
            data-animate='skill-group'
          >
            <h3 className='skills__heading'>{group.label}</h3>

            <ul className={`skills__items skills__items--${group.display}`}>
              {group.skills.map((skill) => (
                <li key={skill} className='skills__item' data-animate='skill'>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills