import { projects, projectFilters } from '../../models/projects.js';
import { useFilter } from '../../controllers/useFilter.js';
import { useProjectModal } from '../../controllers/useProjectModal.js';
import PageHero from '../components/PageHero.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function ProjectsPage() {
  const { active, setActive, visible } = useFilter(projects, 'category');
  const modal = useProjectModal();
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Case Studies"
        title="AI Applications & Research Initiatives"
        text="Practical intelligent systems spanning agricultural diagnostics, language education, and medical image classification."
      />
      <section className="section">
        <div className="container-x">
          <FilterTabs filters={projectFilters} active={active} onChange={setActive} label="Filter projects" />
          <div key={active} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={modal.open} />)}
          </div>
        </div>
      </section>
      <CtaBanner />
      <ProjectModal project={modal.project} onClose={modal.close} />
    </>
  );
}
