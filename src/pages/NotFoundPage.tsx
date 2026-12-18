// src/pages/NotFoundPage.tsx
// Shown for unknown URLs and for /projects/:id with an id that doesn't exist.
import { Link } from 'react-router-dom'
import PageWrapper from '../components/Layout/PageWrapper'

const NotFoundPage = () => (
  <PageWrapper className='section'>
    <h2 className='section__title'>Page not found</h2>
    <p className='proj-center'>That page doesn't exist or has moved.</p>
    <div className='proj-center'>
      <Link to='/projects' className='btn btn--outline'>
        Browse projects
      </Link>
    </div>
  </PageWrapper>
)

export default NotFoundPage