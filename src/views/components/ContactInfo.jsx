import { company } from '../../models/company.js';
import Icon from './Icon.jsx';

function Row({ icon, label, children }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-dark-outline-variant bg-navy-card/60 p-4 transition hover:border-cyan-glow/50">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy-deep text-cyan-glow">
        <Icon name={icon} className="text-2xl" />
      </div>
      <div className="min-w-0">
        <div className="font-label text-xs uppercase tracking-wider text-navy-muted">{label}</div>
        <div className="break-words font-medium text-on-navy-deep">{children}</div>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  return (
    <aside className="space-y-4 rounded-xl bg-navy-deep p-7 md:p-8">
      <h3 className="font-headline text-2xl font-semibold text-on-navy-deep">Official Contact Information</h3>
      <p className="text-navy-muted">Reach out via email, WhatsApp, or the project inquiry form.</p>
      <Row icon="person" label={company.founder.role}>{company.founder.name}</Row>
      <Row icon="mail" label="Email Address">
        <a href={`mailto:${company.email}`} className="hover:text-cyan-glow">{company.email}</a>
      </Row>
      <Row icon="chat" label="WhatsApp">
        <a href={`https://wa.me/${company.whatsappDigits}`} target="_blank" rel="noreferrer" className="hover:text-cyan-glow">{company.whatsapp}</a>
      </Row>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <span className="font-label text-sm text-navy-muted">Social:</span>
        {company.socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-dark-outline-variant px-4 py-1.5 font-label text-sm text-on-navy-deep transition hover:border-cyan-glow hover:text-cyan-glow">
            {s.label}
          </a>
        ))}
      </div>
    </aside>
  );
}
