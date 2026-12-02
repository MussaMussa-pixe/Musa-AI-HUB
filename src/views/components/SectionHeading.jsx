export default function SectionHeading({ eyebrow, title, text, align = 'center', dark = false }) {
  return (
    <div className={`reveal mb-12 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className={`font-headline text-3xl font-bold tracking-tight md:text-[38px] md:leading-[46px] ${dark ? 'text-on-navy-deep' : 'text-navy-deep'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg leading-7 ${dark ? 'text-navy-muted' : 'text-light-on-surface-variant'}`}>{text}</p>}
    </div>
  );
}
