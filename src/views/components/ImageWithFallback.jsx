import { useState } from 'react';

// Shows a branded gradient if the remote image cannot load.
export default function ImageWithFallback({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`bg-gradient-to-br from-navy-card via-electric-blue/40 to-cyan-accent/40 ${className}`} />
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
