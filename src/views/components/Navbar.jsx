import { NavLink, Link } from 'react-router-dom';
import { navLinks } from '../../models/company.js';
import { useMobileMenu } from '../../controllers/useMobileMenu.js';
import { useScrolled } from '../../controllers/useScrollEffects.js';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';

export default function Navbar() {
  const { open, toggle, close } = useMobileMenu();
  const scrolled = useScrolled();
  const desktop = navLinks.filter((l) => l.to !== '/contact');

  return (
    <header
      className={`sticky top-0 z-50 border-b border-dark-outline-variant backdrop-blur-md transition-all duration-300 ${
        scrolled ? 'bg-navy-deep/95 shadow-lg shadow-black/20' : 'bg-navy-deep/80'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo onClick={close} />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {desktop.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative font-label text-sm font-semibold transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-cyan-glow after:transition-transform ${
                  isActive
                    ? 'text-cyan-glow after:scale-x-100'
                    : 'text-navy-muted after:scale-x-0 hover:text-on-navy-deep hover:after:scale-x-100'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-dark-outline-variant text-on-navy-deep transition hover:border-cyan-glow lg:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="text-2xl" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden bg-navy-deep transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? 'grid-rows-[1fr] border-t border-dark-outline-variant' : 'grid-rows-[0fr]'
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) =>
                  `rounded-md px-4 py-3 font-label text-base font-semibold transition ${
                    isActive ? 'bg-navy-card text-cyan-glow' : 'text-navy-muted hover:bg-navy-card hover:text-on-navy-deep'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
