// Brand mark: a geometric lowercase "d" with a terminal cursor — "d_".
export default function Logo({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={`logo-mark ${className}`}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10" fill="#13161b" stroke="#f59e3b" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* bowl of the d */}
      <circle cx="16.5" cy="22.5" r="6.75" stroke="#f59e3b" strokeWidth="3.4" />
      {/* stem of the d */}
      <path d="M23.25 9.5v19.75" stroke="#f59e3b" strokeWidth="3.4" strokeLinecap="round" />
      {/* terminal cursor */}
      <rect className="logo-cursor" x="27.5" y="27.4" width="6" height="3.2" rx="1" fill="#eceef1" />
    </svg>
  );
}
