import Icon from './Icon.jsx';

export default function PillarCard({ pillar, dark = false }) {
  return (
    <div
      className={`reveal rounded-lg border p-6 transition duration-300 hover:-translate-y-1 ${
        dark
          ? 'border-dark-outline-variant bg-navy-card/60 hover:border-cyan-glow/60'
          : 'border-light-outline-variant bg-white hover:border-cyan-accent/60 hover:shadow-card'
      }`}
    >
      <Icon name={pillar.icon} className={`text-3xl ${dark ? 'text-cyan-glow' : 'text-electric-blue'}`} />
      <h3 className={`mt-3 font-headline text-lg font-semibold ${dark ? 'text-on-navy-deep' : 'text-navy-deep'}`}>{pillar.title}</h3>
      <p className={`mt-1 text-sm leading-6 ${dark ? 'text-navy-muted' : 'text-light-on-surface-variant'}`}>{pillar.text}</p>
    </div>
  );
}
