export default function ProcessTimeline({ steps }) {
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="reveal group relative rounded-lg border border-dark-outline-variant bg-navy-card/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-glow/60 hover:shadow-glow"
          style={{ transitionDelay: `${i * 40}ms` }}
        >
          <span className="font-mono text-xs tracking-widest text-cyan-glow">STEP {String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-3 font-headline text-lg font-semibold text-on-navy-deep">{s.title}</h3>
          <p className="mt-2 text-sm leading-6 text-navy-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
