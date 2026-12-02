import { useEffect, useRef, useState } from 'react';

// Controller: animates a "10+" style number when it scrolls into view.
export function useCountUp(target, duration = 1200) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const n = parseInt(target, 10);
    const suffix = String(target).replace(/[0-9]/g, '');
    if (Number.isNaN(n) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setDisplay('0' + suffix);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setDisplay(Math.round(n * (1 - Math.pow(1 - p, 3))) + suffix);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);

  return { ref, display };
}
