import ImageWithFallback from './ImageWithFallback.jsx';
import Icon from './Icon.jsx';

export default function ProjectCard({ project, onOpen, index = 0 }) {
  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="group flex animate-fadeUp flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-card"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-card">
        <ImageWithFallback src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-label text-xs font-semibold uppercase tracking-wider text-cyan-accent">{project.kind}</p>
        <h3 className="mt-2 font-headline text-xl font-semibold text-navy-deep">{project.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-6 text-light-on-surface-variant">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-5 inline-flex items-center gap-1 self-start font-label text-sm font-semibold text-electric-blue transition hover:gap-2"
        >
          View Project <Icon name="arrow_forward" className="text-lg" />
        </button>
      </div>
    </article>
  );
}
