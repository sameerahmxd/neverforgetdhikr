export function Rosette() {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="-20 -20 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${45 * i})`} d="M0 -18 L5 -10 L0 -4 L-5 -10 Z" />
      ))}
      <circle r="2" fill="currentColor" />
    </svg>
  );
}
