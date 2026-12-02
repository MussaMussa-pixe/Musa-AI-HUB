import { company, aboutCards, stats } from '../../models/company.js';
import { images } from '../../models/images.js';
import PageHero from '../components/PageHero.jsx';
import FounderCard from '../components/FounderCard.jsx';
import ImageWithFallback from '../components/ImageWithFallback.jsx';
import StatCounter from '../components/StatCounter.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Icon from '../components/Icon.jsx';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About ${company.name}`}
        title={company.tagline}
        text={`${company.name} is an AI-driven technology and software development company focused on building intelligent, innovative, and practical digital solutions that solve real-world problems.`}
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="font-headline text-3xl font-bold text-navy-deep md:text-[38px] md:leading-[46px]">Making Artificial Intelligence Accessible, Useful, and Impactful</h2>
            <p className="mt-4 text-lg leading-8 text-light-on-surface-variant">
              We transform ideas into powerful AI-powered applications for businesses, researchers, students, and organizations. By combining foundational machine learning research with modern web, mobile, and FastAPI engineering, we deliver software built for real-world reliability.
            </p>
            <div className="mt-6 flex gap-4 rounded-lg border border-light-outline-variant bg-white p-5 shadow-card">
              <Icon name="agriculture" className="text-3xl text-success" />
              <div>
                <h3 className="font-headline text-lg font-semibold text-navy-deep">Commitment to Real-World Challenges</h3>
                <p className="mt-1 text-[15px] leading-6 text-light-on-surface-variant">From agricultural crop disease diagnostics and intelligent farming assistants to language coaching and medical image analysis, our work focuses on tangible human utility.</p>
              </div>
            </div>
          </div>
          <div className="reveal relative">
            <div className="absolute -inset-3 rounded-xl bg-gradient-to-br from-electric-blue/30 to-cyan-accent/30 blur-xl" aria-hidden="true" />
            <ImageWithFallback src={images.hero} alt="Futuristic neural network visualization" className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-card" />
          </div>
        </div>
      </section>

      <section className="bg-navy-deep">
        <div className="container-x grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </section>

      <section className="section bg-light-surface-container-low">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutCards.map((c) => (
              <div key={c.title} className="reveal rounded-lg border border-light-outline-variant bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-accent/60 hover:shadow-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-light-tertiary-container text-light-tertiary"><Icon name={c.icon} className="text-2xl" /></div>
                <h3 className="font-headline text-xl font-semibold text-navy-deep">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-light-on-surface-variant">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section"><div className="container-x"><FounderCard /></div></section>
      <CtaBanner />
    </>
  );
}
