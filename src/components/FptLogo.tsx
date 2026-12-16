import React from 'react';

interface FptLogoProps {
  customLogoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  onDark?: boolean;
  className?: string;
}

export const FptLogo: React.FC<FptLogoProps> = ({
  customLogoUrl,
  size = 'md',
  onDark = false,
  className = '',
}) => {
  const heightClass =
    size === 'lg' ? 'h-16' : size === 'sm' ? 'h-7' : 'h-9';

  if (customLogoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
        <img
          src={customLogoUrl}
          alt="Logo Tập đoàn FPT"
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto max-w-[180px] object-contain`}
        />
      </div>
    );
  }

  // Official FPT 3-slanted-block vector emblem:
  // Block 1: FPT Blue (#0066B3) with slanted white 'F'
  // Block 2: FPT Orange (#F37021) with slanted white 'P'
  // Block 3: FPT Green (#0DB14B) with slanted white 'T'
  const svgWidth = size === 'lg' ? 176 : size === 'sm' ? 76 : 104;
  const svgHeight = size === 'lg' ? 64 : size === 'sm' ? 28 : 38;

  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 180 66"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Logo Tập đoàn FPT"
      >
        {/* Subtle curved base underline reminiscent of FPT brand motion */}
        <path
          d="M12 58C56 64 124 64 166 56"
          stroke={onDark ? 'rgba(255,255,255,0.22)' : 'rgba(6,27,58,0.14)'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Slanted Block 1: FPT Blue (#0066B3) */}
        <path
          d="M18 9C19.2 4.5 23.2 2 27.8 2H56.5C60.6 2 63.4 5.9 62.2 9.8L51.5 47.2C50.3 51.3 46.5 54 42.2 54H13.5C9.4 54 6.6 50.1 7.8 46.2L18 9Z"
          fill="#0066B3"
        />
        {/* Crisp italic F */}
        <path
          d="M27.8 14.5H49.2L47.3 21.3H33.9L32.3 27H44.3L42.5 33.4H30.5L27.6 43.8H19.6L27.8 14.5Z"
          fill="#FFFFFF"
        />

        {/* Slanted Block 2: FPT Orange (#F37021) */}
        <path
          d="M72.5 9C73.7 4.5 77.7 2 82.3 2H111C115.1 2 117.9 5.9 116.7 9.8L106 47.2C104.8 51.3 101 54 96.7 54H68C63.9 54 61.1 50.1 62.3 46.2L72.5 9Z"
          fill="#F37021"
        />
        {/* Crisp italic P */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M82.4 14.5H97.2C103.8 14.5 106.9 18.4 105.4 24.1C103.9 29.8 99.1 33.7 92.2 33.7H85.1L82.3 43.8H74.3L82.4 14.5ZM89.1 20.9L86.8 27.6H92.4C95.3 27.6 97.1 26.2 97.7 24.1C98.3 22.1 97.1 20.9 94.4 20.9H89.1Z"
          fill="#FFFFFF"
        />

        {/* Slanted Block 3: FPT Green (#0DB14B) */}
        <path
          d="M127 9C128.2 4.5 132.2 2 136.8 2H165.5C169.6 2 172.4 5.9 171.2 9.8L160.5 47.2C159.3 51.3 155.5 54 151.2 54H122.5C118.4 54 115.6 50.1 116.8 46.2L127 9Z"
          fill="#0DB14B"
        />
        {/* Crisp italic T */}
        <path
          d="M133.4 14.5H160.2L158.3 21.3H148.9L142.6 43.8H134.6L140.9 21.3H131.5L133.4 14.5Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
