import { Link } from 'react-router-dom';
import { company, aboutCards, pillars, flagshipPillar, stats } from '../../models/company.js';
import { services, processSteps, stackPreview } from '../../models/services.js';
import { projects } from '../../models/projects.js';
import { images } from '../../models/images.js';
import { useProjectModal } from '../../controllers/useProjectModal.js';
import NeuralCanvas from '../components/NeuralCanvas.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import ProcessTimeline from '../components/ProcessTimeline.jsx';
import PillarCard from '../components/PillarCard.jsx';
import StatCounter from '../components/StatCounter.jsx';
import FounderCard from '../components/FounderCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ContactInfo from '../components/ContactInfo.jsx';
import ImageWithFallback from '../components/ImageWithFallback.jsx';
import Icon from '../components/Icon.jsx';

export default function HomePage() {
  const modal = useProjectModal();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <NeuralCanvas />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-electric-blue/30 blur-[120px]" aria-hidden="true" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-accent/20 blur-[120px]" aria-hidden="true" />

        <div className="container-x relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-fadeUp">
            <span className="chip-dark mb-6 !px-4 !py-1.5 !text-xs">
              <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-cyan-glow" />
              {company.tagline}
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tight text-on-navy-deep sm:text-5xl md:text-[56px] md:leading-[64px]">
              Building Intelligent Solutions for a{' '}
              <span className="bg-gradient-to-r from-cyan-glow to-electric-blue bg-clip-text text-transparent">Smarter Future.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-navy-muted">
              {company.name} is an AI-driven technology and software development company transforming ambitious ideas into production-ready machine learning, generative AI, computer vision, and full-stack digital systems that solve real-world problems.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary">Explore Our Services <Icon name="arrow_forward" className="text-lg" /></Link>
              <Link to="/contact" className="btn-ghost">Start a Project</Link>
            </div>
          </div>

          <div className="relative animate-fadeUp [animation-delay:150ms]">
            <div className="absolute -inset-4 rounded-xl bg-gradient-to-br from-electric-blue/30 to-cyan-accent/20 blur-2xl" aria-hidden="true" />
            <div className="relative animate-float rounded-xl border border-cyan-glow/25 bg-navy-surface/80 p-6 backdrop-blur-md">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon name="hub" className="text-3xl text-cyan-glow" />
                  <div>
                    <div className="font-headline text-lg font-semibold text-on-navy-deep">Musa AI Stack</div>
                    <div className="text-xs text-navy-muted">End-to-End Intelligence Pipeline</div>
                  </div>
                </div>
                <span className="chip-dark">AI-FIRST</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {stackPreview.map((s) => (
                  <div key={s.title} className="rounded-lg border border-dark-outline-variant bg-navy-card/80 p-4 transition hover:border-cyan-glow/60">
                    <Icon name={s.icon} className="text-2xl text-cyan-glow" />
                    <div className="mt-2 font-headline text-sm font-semibold text-on-navy-deep">{s.title}</div>
                    <div className="text-xs text-navy-muted">{s.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-dark-outline-variant bg-navy-surface/60 backdrop-blur">
          <div className="container-x grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
            {stats.map((s) => <StatCounter key={s.label} {...s} />)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Core Capabilities" title="Comprehensive AI & Software Engineering Services" text="From foundational deep learning research to production web, mobile, and FastAPI architectures." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="btn-outline">View all services <Icon name="arrow_forward" className="text-lg" /></Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section bg-light-surface-container-low">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative">
            <div className="absolute -inset-3 rounded-xl bg-gradient-to-br from-electric-blue/30 to-cyan-accent/30 blur-xl" aria-hidden="true" />
            <ImageWithFallback src={images.hero} alt="Futuristic neural network visualization representing Musa AI Hub engineering" className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-card" />
          </div>
          <div className="reveal">
            <p className="eyebrow mb-3">About {company.name}</p>
            <h2 className="font-headline text-3xl font-bold text-navy-deep md:text-[38px] md:leading-[46px]">Turning Frontier AI Research Into Practical Digital Reality</h2>
            <p className="mt-4 text-lg leading-8 text-light-on-surface-variant">
              {company.name} is an innovative AI and software development company committed to solving real-world challenges through technology. Our mission is to make Artificial Intelligence accessible, useful, and impactful for businesses, researchers, students, and organizations.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutCards.map((c) => (
                <div key={c.title} className="rounded-lg border border-light-outline-variant bg-white p-5 transition hover:border-cyan-accent/60 hover:shadow-card">
                  <Icon name={c.icon} className="text-2xl text-electric-blue" />
                  <h3 className="mt-2 font-headline text-base font-semibold text-navy-deep">{c.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-light-on-surface-variant">{c.text}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary mt-8">Learn more about us</Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section relative overflow-hidden bg-navy-deep">
        <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="Why Choose Musa AI Hub" title="Engineered for Precision, Scale, and Real-World Impact" text="Seven foundational pillars that guide every AI model and software platform we ship." />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="reveal rounded-lg border border-cyan-glow/40 bg-gradient-to-br from-navy-card to-navy-surface p-8 shadow-glow lg:row-span-2">
              <Icon name={flagshipPillar.icon} className="text-5xl text-cyan-glow" />
              <h3 className="mt-4 font-headline text-2xl font-semibold text-on-navy-deep">{flagshipPillar.title}</h3>
              <p className="mt-3 leading-7 text-navy-muted">{flagshipPillar.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">{flagshipPillar.tags.map((t) => <span key={t} className="chip-dark">{t}</span>)}</div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
              {pillars.map((p) => <PillarCard key={p.title} pillar={p} dark />)}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Portfolio & Research" title="Selected AI Applications & Research Initiatives" text="Practical intelligent systems spanning agricultural diagnostics, language education, and medical imaging." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={modal.open} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/projects" className="btn-outline">Browse full portfolio <Icon name="arrow_forward" className="text-lg" /></Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy-deep">
        <div className="container-x">
          <SectionHeading dark eyebrow="How We Build" title="Our Development Process" />
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container-x"><FounderCard /></div>
      </section>

      {/* Contact */}
      <section className="section bg-light-surface-container-low">
        <div className="container-x">
          <SectionHeading eyebrow="Get in Touch" title="Start Your AI & Software Project" text="Share your idea, research challenge, or software requirements. Our engineering team will review your inquiry and follow up promptly." />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr]">
            <div className="reveal"><ContactInfo /></div>
            <div className="reveal"><ContactForm /></div>
          </div>
        </div>
      </section>

      <ProjectModal project={modal.project} onClose={modal.close} />
    </>
  );
}
