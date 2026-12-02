import { company } from '../../models/company.js';
import { images } from '../../models/images.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Icon from './Icon.jsx';

export default function FounderCard() {
  const f = company.founder;
  return (
    <div className="reveal grid items-center gap-10 overflow-hidden rounded-xl border border-light-outline-variant bg-white p-6 shadow-card md:grid-cols-[320px_1fr] md:p-10">
      <div className="relative mx-auto w-full max-w-xs">
        <div className="absolute -inset-3 rounded-xl bg-gradient-to-br from-electric-blue/40 to-cyan-accent/40 blur-xl" aria-hidden="true" />
        <ImageWithFallback src={images.founder} alt={`${f.name}, ${f.role} of ${company.name}`} className="relative aspect-[4/5] w-full rounded-lg object-cover" />
      </div>
      <div>
        <p className="eyebrow mb-2">Founder &amp; Leadership</p>
        <h3 className="font-headline text-3xl font-bold text-navy-deep">{f.name}</h3>
        <p className="font-label text-sm font-semibold text-electric-blue">{f.role}, {company.name}</p>
        <p className="mt-4 leading-7 text-light-on-surface-variant">{f.bio}</p>
        <blockquote className="mt-5 rounded-r-md border-l-4 border-cyan-accent bg-light-tertiary-container/50 p-5 italic leading-7 text-navy-deep">
          “{f.quote}”
        </blockquote>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${company.email}`} className="btn-primary"><Icon name="mail" className="text-lg" /> Email {f.name}</a>
          <a href={`https://wa.me/${company.whatsappDigits}`} target="_blank" rel="noreferrer" className="btn-outline">
            <Icon name="chat" className="text-lg" /> WhatsApp {company.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
