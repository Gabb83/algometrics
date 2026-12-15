type AlgoMetricsLogoProps = {
  className?: string;
  gradient?: boolean;
};

export default function AlgoMetricsLogo({
  className = "w-5 h-5",
  gradient = false,
}: AlgoMetricsLogoProps) {
  const cor = gradient ? "url(#algometrics-logo-grad)" : "currentColor";

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={cor}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {gradient && (
        <defs>
          <linearGradient
            id="algometrics-logo-grad"
            x1="2"
            y1="12"
            x2="22"
            y2="12"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      )}
      <line x1="2" y1="20" x2="22" y2="20" strokeWidth={1.2} opacity={0.35} />
      <polyline points="3,18.5 6.5,5.5 12,18.5" />
      <polyline points="3.42,16.94 12,6.5 15.5,15 19,6.5 21.5,18.5" />
      <circle cx="6.5" cy="5.5" r="1.2" fill={cor} stroke="none" />
      <circle cx="12" cy="6.5" r="1.2" fill={cor} stroke="none" />
      <circle cx="15.5" cy="15" r="1.15" fill={cor} stroke="none" />
      <circle cx="19" cy="6.5" r="1.2" fill={cor} stroke="none" />
    </svg>
  );
}
