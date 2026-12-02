import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback.jsx';
import Icon from './Icon.jsx';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative max-h-[90vh] w-full max-w-2xl animate-pop overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="relative aspect-[16/8] bg-navy-card">
          <ImageWithFallback src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy-deep/80 text-white transition hover:bg-navy-deep"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="p-7">
          <p className="font-label text-xs font-semibold uppercase tracking-wider text-cyan-accent">{project.kind}</p>
          <h3 id="modal-title" className="mt-2 font-headline text-2xl font-semibold text-navy-deep">{project.title}</h3>
          <p className="mt-3 leading-7 text-light-on-surface-variant">{project.description}</p>
          <h4 className="mt-6 font-label text-sm font-semibold text-navy-deep">Technologies</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" onClick={onClose} className="btn-primary">Discuss Similar Project</Link>
            <button type="button" onClick={onClose} className="btn-outline">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
