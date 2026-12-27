/**
 * ReactBits-inspired ShinyText component:
 * Sweeps a soft, glossy light band across text while respecting prefers-reduced-motion.
 */
export default function ShinyText({
  text,
  speed = 4.5,
  variant = 'gold',
  className = '',
}) {
  const gradient =
    variant === 'ivory'
      ? 'linear-gradient(110deg, rgba(244,237,226,0.72) 40%, rgba(255,255,255,1) 50%, rgba(244,237,226,0.72) 60%)'
      : 'linear-gradient(110deg, #E2AE3B 34%, #F9DF8B 44%, #FFFFFF 50%, #F9DF8B 56%, #E2AE3B 66%)';

  return (
    <span
      className={`inline-block animate-shiny-text ${className}`}
      style={{
        backgroundImage: gradient,
        '--shiny-speed': `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}
