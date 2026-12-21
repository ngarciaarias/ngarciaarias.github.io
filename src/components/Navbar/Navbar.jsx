// Navbar: changes from the template are marked "CHANGED".
// Plain "#section" links clash with HashRouter, so they became router Links.
import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import Brightness2Icon from '@mui/icons-material/Brightness2'
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import { ThemeContext } from '../../contexts/theme'
//import { skills, contact } from '../../portfolio'
import './Navbar.css'
import { contact } from '../../portfolio'
import { hasSkills } from '../../data/skills'
const Navbar = () => {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext)
  const [showNavList, setShowNavList] = useState(false)

  const toggleNavList = () => setShowNavList(!showNavList)

  return (
    <nav className='center nav'>
      <ul
        style={{ display: showNavList ? 'flex' : null }}
        className='nav__list'
      >
        {/* CHANGED: goes to the standalone /projects page. */}
        <li className='nav__list-item'>
          <Link
            to='/projects'
            onClick={toggleNavList}
            className='link link--nav'
          >
            Projects
          </Link>
        </li>

        {/* CHANGED: go to the home page, then ScrollManager scrolls to #skills. */}
        {hasSkills() ? (
          <li className='nav__list-item'>
            <Link
              to='/'
              state={{ scrollTo: 'skills' }}
              onClick={toggleNavList}
              className='link link--nav'
            >
              Skills
            </Link>
          </li>
        ) : null}

        {contact.email ? (
          <li className='nav__list-item'>
            <Link
              to='/'
              state={{ scrollTo: 'contact' }}
              onClick={toggleNavList}
              className='link link--nav'
            >
              Contact
            </Link>
          </li>
        ) : null}
      </ul>

      <button
        type='button'
        onClick={toggleTheme}
        className='btn btn--icon nav__theme'
        aria-label='toggle theme'
      >
        {themeName === 'dark' ? <WbSunnyRoundedIcon /> : <Brightness2Icon />}
      </button>

      <button
        type='button'
        onClick={toggleNavList}
        className='btn btn--icon nav__hamburger'
        aria-label='toggle navigation'
      >
        {showNavList ? <CloseIcon /> : <MenuIcon />}
      </button>
    </nav>
  )
}

export default Navbar