import { paths } from '../i18n/locale'
import { createHashRouter } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { HomePage } from '../pages/HomePage'
import { AboutPage } from '../pages/AboutPage'
import { ProjectsPage } from '../pages/ProjectsPage'
import { ProjectDetailPage } from '../pages/ProjectDetailPage'
import { ContactPage } from '../pages/ContactPage'

export const portfolioRoutes = [{
  element: <Layout />,
  children: Object.values(paths).flatMap((path) => [
    { path: path.home, element: <HomePage /> },
    { path: path.about, element: <AboutPage /> },
    { path: path.projects, element: <ProjectsPage /> },
    { path: path.projects + '/:id', element: <ProjectDetailPage /> },
    { path: path.contact, element: <ContactPage /> },
  ]),
}]

export const router = createHashRouter(portfolioRoutes)
