import Icon from './Icon.jsx';

export default function TechCard({ group }) {
  return (
    <article className="reveal group rounded-lg border border-light-outline-variant bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-accent/60 hover:shadow-card">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-navy-deep text-cyan-glow transition group-hover:shadow-glow">
        <Icon name={group.icon} className="text-3xl" />
      </div>
      <h3 className="font-headline text-2xl font-semibold text-navy-deep">{group.title}</h3>
      <p className="mt-2 leading-7 text-light-on-surface-variant">{group.text}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {group.items.map((t) => <span key={t} className="chip !px-4 !py-1.5 !text-xs">{t}</span>)}
      </div>
    </article>
  );
}
