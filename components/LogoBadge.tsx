export default function LogoBadge({ size = 46 }: { size?: number }) {
  return (
    <svg
      className="logo-badge"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Giải mã tài chính"
    >
      <rect width="100" height="100" rx="26" fill="#FFBA08" />
      <g fill="#0A2472">
        <circle cx="50" cy="36" r="24" />
        <rect x="46" y="58" width="8" height="28" rx="2" />
        <path d="M50,86 C32,86 8,80 4,64 C26,58 46,68 50,84 Z" />
        <path d="M50,86 C68,86 92,80 96,64 C74,58 54,68 50,84 Z" />
      </g>
      <text
        x="50"
        y="37"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Arial, sans-serif"
        fontWeight={700}
        fontSize={26}
        fill="#FFBA08"
      >
        $
      </text>
    </svg>
  );
}
