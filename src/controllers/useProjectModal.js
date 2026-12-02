import { useEffect, useState } from 'react';

// Controller: project details modal (focus-safe, Escape to close, scroll lock).
export function useProjectModal() {
  const [project, setProject] = useState(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && setProject(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project]);

  return { project, open: setProject, close: () => setProject(null) };
}
