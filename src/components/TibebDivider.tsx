interface TibebDividerProps {
  className?: string;
  light?: boolean;
}

/**
 * Subtle geometric divider inspired by traditional Ethiopian Tibeb weaving.
 */
export function TibebDivider({ className = '', light = false }: TibebDividerProps) {
  const stroke = light ? '#E8CFA0' : '#D4AF70';
  const accent = light ? '#F7F0E5' : '#722F3E';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(to left, ${stroke}, transparent)`,
        }}
      />
      <svg
        width="44"
        height="16"
        viewBox="0 0 44 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M22 1L29 8L22 15L15 8L22 1Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path d="M22 4.5L25.5 8L22 11.5L18.5 8L22 4.5Z" fill={accent} />
        <path d="M9 5L12 8L9 11L6 8L9 5Z" fill={stroke} opacity="0.85" />
        <path d="M35 5L38 8L35 11L32 8L35 5Z" fill={stroke} opacity="0.85" />
        <circle cx="2" cy="8" r="1.2" fill={stroke} opacity="0.7" />
        <circle cx="42" cy="8" r="1.2" fill={stroke} opacity="0.7" />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(to right, ${stroke}, transparent)`,
        }}
      />
    </div>
  );
}
