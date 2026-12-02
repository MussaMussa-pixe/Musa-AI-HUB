import Icon from './Icon.jsx';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <article
      style={{ animationDelay: `${index * 50}ms` }}
      className="group animate-fadeUp rounded-lg border border-light-outline-variant bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-accent/60 hover:shadow-card"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-light-tertiary-container text-light-tertiary transition group-hover:bg-electric-blue group-hover:text-white">
        <Icon name={service.icon} className="text-3xl" />
      </div>
      <h3 className="font-headline text-xl font-semibold text-navy-deep">{service.title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-light-on-surface-variant">{service.text}</p>
    </article>
  );
}
