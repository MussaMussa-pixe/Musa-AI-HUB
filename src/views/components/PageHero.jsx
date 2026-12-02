export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-electric-blue/25 blur-[120px]" aria-hidden="true" />
      <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-cyan-accent/15 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative py-20 md:py-28">
        <div className="max-w-3xl animate-fadeUp">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-on-navy-deep md:text-[56px] md:leading-[64px]">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-navy-muted">{text}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
