import { services, serviceFilters, processSteps } from '../../models/services.js';
import { useFilter } from '../../controllers/useFilter.js';
import PageHero from '../components/PageHero.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import ProcessTimeline from '../components/ProcessTimeline.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function ServicesPage() {
  const { active, setActive, visible } = useFilter(services, 'group');
  return (
    <>
      <PageHero
        eyebrow="Core Services"
        title="End-to-End AI & Software Engineering Services"
        text="From deep learning research and agentic AI workflows to cross-platform Flutter apps and scalable FastAPI backends."
      />
      <section className="section">
        <div className="container-x">
          <FilterTabs filters={serviceFilters} active={active} onChange={setActive} label="Filter services" />
          <div key={active} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
        </div>
      </section>
      <section className="section bg-navy-deep">
        <div className="container-x">
          <SectionHeading dark eyebrow="Delivery Workflow" title="Our Development Process" />
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
