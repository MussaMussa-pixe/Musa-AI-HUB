import { useMemo, useState } from 'react';

// Controller: generic category filter used by Services and Projects pages.
export function useFilter(items, key) {
  const [active, setActive] = useState('all');
  const visible = useMemo(
    () => (active === 'all' ? items : items.filter((i) => i[key] === active)),
    [items, key, active]
  );
  return { active, setActive, visible };
}
