import { Link } from 'react-router-dom';
import { company, navLinks } from '../../models/company.js';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant bg-navy-deep text-navy-muted">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-6">
            {company.name} – {company.tagline}
          </p>
          <p className="text-sm">Founded by {company.founder.name} | {company.founder.role}</p>
        </div>

        <div>
          <h3 className="mb-4 font-label text-sm font-semibold uppercase tracking-widest text-on-navy-deep">Explore</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-cyan-glow">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-label text-sm font-semibold uppercase tracking-widest text-on-navy-deep">Direct Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Icon name="mail" className="text-lg text-cyan-glow" />
              <a href={`mailto:${company.email}`} className="transition hover:text-cyan-glow">{company.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="chat" className="text-lg text-cyan-glow" />
              <a href={`https://wa.me/${company.whatsappDigits}`} target="_blank" rel="noreferrer" className="transition hover:text-cyan-glow">
                WhatsApp: {company.whatsapp}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-dark-outline-variant py-5 text-center text-xs">
        Copyright © {new Date().getFullYear()} {company.name}. All Rights Reserved.
      </div>
    </footer>
  );
}
