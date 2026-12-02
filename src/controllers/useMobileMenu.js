import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Controller: mobile navigation state; closes on route change and Escape.
export function useMobileMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return { open, toggle: () => setOpen((o) => !o), close: () => setOpen(false) };
}
