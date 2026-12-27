interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

/**
 * Smooth luxury curved section wave accented with a delicate Champagne Gold hairline.
 */
export function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none -my-px select-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block h-10 sm:h-14 md:h-16 w-full ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,34 C360,92 1080,-12 1440,46 L1440,90 L0,90 Z"
          fill={bottomColor}
        />
        <path
          d="M0,34 C360,92 1080,-12 1440,46"
          fill="none"
          stroke="#D4AF70"
          strokeWidth="2.4"
          strokeOpacity="0.82"
        />
      </svg>
    </div>
  );
}
