import { Routes, Route } from 'react-router-dom';
import Layout from './views/components/Layout.jsx';
import HomePage from './views/pages/HomePage.jsx';
import AboutPage from './views/pages/AboutPage.jsx';
import ServicesPage from './views/pages/ServicesPage.jsx';
import ProjectsPage from './views/pages/ProjectsPage.jsx';
import TechnologiesPage from './views/pages/TechnologiesPage.jsx';
import ContactPage from './views/pages/ContactPage.jsx';
import NotFoundPage from './views/pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="technologies" element={<TechnologiesPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
