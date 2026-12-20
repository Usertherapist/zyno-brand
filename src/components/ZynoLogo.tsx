import React from 'react';

export const ZYNO_PATHS = {
  leftArm:
    'M 3.5424 12.0781 C 4.5118 11.5491 5.7279 11.9058 6.2573 12.8750 C 7.2897 14.7655 9.3689 15.9999 11.5229 16.0000 L 11.5229 20.0000 C 7.8987 19.9999 4.4826 17.9740 2.7455 14.7930 C 2.2163 13.8236 2.5732 12.6075 3.5424 12.0781 Z',
  rightArm:
    'M 19.4995 4.0000 C 20.6040 4.0000 21.4995 4.8954 21.4995 6.0000 L 21.4995 10.0000 C 21.4995 13.5387 19.5640 16.8908 16.4994 18.6602 L 14.4994 15.1953 C 16.3233 14.1422 17.4994 12.1061 17.4994 10.0000 L 17.4994 6.0000 C 17.4994 4.8956 18.3951 4.0003 19.4995 4.0000 Z',
  head:
    'M 11.5229 6.0000 C 13.7319 6.0002 15.5229 7.7910 15.5229 10.0000 C 15.5229 12.2090 13.7319 13.9998 11.5229 14.0000 C 9.3137 14.0000 7.5229 12.2091 7.5229 10.0000 C 7.5229 7.7909 9.3137 6.0000 11.5229 6.0000 Z',
};

export function buildZynoSvgString(color: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <path d="${ZYNO_PATHS.leftArm}" fill="${color}"/>
  <path d="${ZYNO_PATHS.rightArm}" fill="${color}"/>
  <path d="${ZYNO_PATHS.head}" fill="${color}"/>
</svg>`;
}

export function downloadZynoSvg(color: string, filename = 'zyno-mark.svg') {
  const svg = buildZynoSvgString(color);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface ZynoLogoProps {
  size?: number;
  color?: string;
  className?: string;
  sparkle?: boolean;
  mode?: 'static' | 'orbit' | 'stretch' | 'elastic' | 'ai';
  pullOffset?: number;
}

export const ZynoLogo: React.FC<ZynoLogoProps> = ({
  size = 40,
  color = 'currentColor',
  className = '',
  sparkle = false,
  mode = 'static',
  pullOffset = 0,
}) => {
  const showSparkle = sparkle || mode === 'ai';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`zyno-svg zyno-svg--${mode} ${className}`}
      aria-label="Zyno Logo"
    >
      <path
        d={ZYNO_PATHS.leftArm}
        fill={color}
        className="zyno-part zyno-left-arm"
      />
      <path
        d={ZYNO_PATHS.rightArm}
        fill={color}
        className="zyno-part zyno-right-arm"
        style={
          mode === 'elastic' && pullOffset !== 0
            ? {
                transform: `translateY(${pullOffset}px) scaleY(${1 + pullOffset * 0.035})`,
                transformOrigin: '19.5px 15px',
                transition: 'none',
              }
            : undefined
        }
      />
      <path d={ZYNO_PATHS.head} fill={color} className="zyno-part zyno-head" />

      {showSparkle && (
        <path
          d="M 5.4 3.2 L 6.0 4.8 L 7.6 5.4 L 6.0 6.0 L 5.4 7.6 L 4.8 6.0 L 3.2 5.4 L 4.8 4.8 Z"
          fill="#16D3A5"
          className="zyno-sparkle"
        />
      )}
    </svg>
  );
};
