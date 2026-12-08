// Geometric "KK" mark: two stroked K's built from lines, offset and overlapping.
export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="#F97316" strokeWidth="4.5" strokeLinecap="square" role="img" aria-label="KK logo">
      <path d="M8 8v32M8 24l14-16M12 22l12 18" />
      <path d="M26 8v32M26 24l14-16M30 22l12 18" opacity=".75" />
    </svg>
  );
}
