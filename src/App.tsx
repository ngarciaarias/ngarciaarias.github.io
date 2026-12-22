// src/App.tsx  (replaces App.js: delete the old file)
// Layout shell: header, routed page content, scroll button, footer.

import { useContext } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ThemeContext } from './contexts/theme'
import Header from './components/Header/Header'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import Footer from './components/Footer/Footer'
import ScrollManager from './components/Layout/ScrollManager'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import LogoLoader from './components/Logo/LogoLoader'
import './App.css'

const App = () => {
  const [{ themeName }] = useContext(ThemeContext)

  return (
    // HashRouter keeps routes after the "#" (e.g. /#/projects/some-id) so
    // refreshing or sharing a deep link works on GitHub Pages (static hosting).
    <HashRouter>
      {/* The theme class stays on the root div, so every page gets dark/light. */}
      <div id='top' className={`${themeName} app`}>
        <LogoLoader/>
        <Header />
        <ScrollManager />

        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/projects' element={<ProjectsPage />} />
            <Route path='/projects/:id' element={<ProjectDetailPage />} />
            {/* Catch-all for unknown URLs */}
            <Route path='*' element={<NotFoundPage />} />
          </Routes>
        </main>

        <ScrollToTop />
        <Footer />
      </div>
    </HashRouter>
  )
}

export default App