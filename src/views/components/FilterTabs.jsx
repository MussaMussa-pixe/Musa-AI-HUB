export default function FilterTabs({ filters, active, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap justify-center gap-3">
      {filters.map((f) => (
        <button
          key={f.id}
          role="tab"
          aria-selected={active === f.id}
          onClick={() => onChange(f.id)}
          className={`rounded-full px-5 py-2.5 font-label text-sm font-semibold transition ${
            active === f.id
              ? 'bg-electric-blue text-white shadow-lg shadow-electric-blue/30'
              : 'border border-light-outline-variant bg-white text-light-on-surface hover:border-electric-blue hover:text-electric-blue'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
