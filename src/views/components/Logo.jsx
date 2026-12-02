import { Link } from 'react-router-dom';
import { company } from '../../models/company.js';

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex shrink-0 items-center gap-3" aria-label={`${company.name} home`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-cyan-accent/40 bg-navy-card transition group-hover:shadow-glow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18V6L10 13L14 8L20 18" stroke="#4CD7F6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="4" cy="6" r="2" fill="#1D63ED" />
          <circle cx="10" cy="13" r="2" fill="#4CD7F6" />
          <circle cx="14" cy="8" r="2" fill="#4CD7F6" />
          <circle cx="20" cy="18" r="2" fill="#1D63ED" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-headline text-xl font-semibold tracking-tight text-on-navy-deep">{company.name}</span>
        <span className="hidden font-label text-xs font-medium text-cyan-glow sm:block">{company.subtitle}</span>
      </div>
    </Link>
  );
}
