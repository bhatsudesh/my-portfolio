import { iconPaths } from './iconPaths.js';

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {iconPaths[name].map(([d, offset]) => (
        <path key={`${d}-${offset}`} d={d} transform={`translate(${offset})`} />
      ))}
    </svg>
  );
}
