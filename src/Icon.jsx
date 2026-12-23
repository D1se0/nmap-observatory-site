import { PATHS, FILL } from './icons-data.js';

/** Icono Phosphor (MIT) en SVG inline. `fill` usa el peso relleno si existe. */
export default function Icon({ name, size = 20, fill = false, className = '', title }) {
  const raw = PATHS[name];
  const filled = fill && FILL[name];
  if (!raw && !filled) return null;
  const inner = filled
    ? <path d={FILL[name]} />
    : raw.startsWith('RAW:')
      ? <g dangerouslySetInnerHTML={{ __html: raw.slice(4) }} />
      : <path d={raw} />;
  return (
    <svg className={`ic ${className}`} viewBox="0 0 256 256" width={size} height={size}
      fill="currentColor" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {inner}
    </svg>
  );
}
