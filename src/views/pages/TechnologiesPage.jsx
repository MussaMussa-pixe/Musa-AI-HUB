import { techGroups } from '../../models/technologies.js';
import { pillars, flagshipPillar } from '../../models/company.js';
import PageHero from '../components/PageHero.jsx';
import TechCard from '../components/TechCard.jsx';
import PillarCard from '../components/PillarCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CtaBanner from '../components/CtaBanner.jsx';

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Stack"
        title="Modern AI & Full-Stack Engineering Architecture"
        text="We build with proven, modern frameworks across deep learning, large language models, mobile, web, and scalable Python backends."
      />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {techGroups.map((g) => <TechCard key={g.title} group={g} />)}
        </div>
      </section>
      <section className="section bg-light-surface-container-low">
        <div className="container-x">
          <SectionHeading eyebrow="Why Choose Musa AI Hub" title="Seven Pillars of Our Engineering" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <PillarCard pillar={flagshipPillar} />
            {pillars.map((p) => <PillarCard key={p.title} pillar={p} />)}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
