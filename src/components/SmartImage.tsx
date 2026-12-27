import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderLabel?: string;
  fileHint?: string;
  dark?: boolean;
  onClick?: () => void;
}

/**
 * Renders the real photo if present in public/images/.
 * Until the photo is added, gracefully shows an elegant Royal Luxury placeholder frame.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  placeholderLabel,
  fileHint,
  dark = false,
  onClick,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center text-center select-none ${
          dark
            ? 'bg-gradient-to-br from-[#5B2431] via-[#722F3E] to-[#3D2928] text-[#F7F0E5]'
            : 'bg-gradient-to-br from-[#EADCC8] via-[#F3E9DB] to-[#E5D3B8] text-[#722F3E]'
        } ${className}`}
      >
        <div
          className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border ${
            dark
              ? 'border-[#D4AF70]/50 bg-white/5 text-[#D4AF70]'
              : 'border-[#D4AF70]/70 bg-white/60 text-[#722F3E]'
          }`}
        >
          <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        {placeholderLabel && (
          <p className="font-serif text-base font-medium tracking-wide px-4">
            {placeholderLabel}
          </p>
        )}
        {fileHint && (
          <p
            className={`mt-1 text-[11px] tracking-wider opacity-75 ${
              dark ? 'text-[#EADCC8]' : 'text-[#3D2928]'
            }`}
          >
            {fileHint}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
    />
  );
}
