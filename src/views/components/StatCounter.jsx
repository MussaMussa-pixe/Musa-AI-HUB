import { useCountUp } from '../../controllers/useCountUp.js';

export default function StatCounter({ value, label }) {
  const { ref, display } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-headline text-4xl font-bold text-on-navy-deep md:text-5xl">{display}</div>
      <div className="mt-1 text-sm text-navy-muted">{label}</div>
    </div>
  );
}
