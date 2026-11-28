import React from 'react';
import { ElementId, ELEMENT_MAP } from '../data/elements';

interface ElementGlyphProps {
  id: ElementId;
  size?: number;
  className?: string;
}

/**
 * Crisp geometric SVG insignia for each Dragon City element.
 * Pure inline vectors so zero external icon assets can ever break.
 */
export const ElementGlyph: React.FC<ElementGlyphProps> = ({
  id,
  size = 16,
  className = '',
}) => {
  const color = ELEMENT_MAP[id]?.accentHex ?? '#44403C';

  const renderShape = () => {
    switch (id) {
      case 'terra':
        return <polygon points="12,3 21,19 3,19" />;
      case 'flame':
        return <path d="M12 2.5C15.5 7 19 10.2 19 14.2a7 7 0 1 1-14 0c0-2.7 1.4-5.2 3.5-7-.2 2.1.8 3.2 2.1 3.7C10.5 7.5 11.2 4.8 12 2.5Z" />;
      case 'sea':
        return <path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z" />;
      case 'nature':
        return <path d="M19 4C11 4 5 9 5 16.5c0 .9.1 1.7.3 2.5.8.2 1.6.3 2.5.3C15.3 19.3 19 13 19 4ZM6.5 17.5 14 10" />;
      case 'electric':
        return <polygon points="13,2 5,13 11,13 10,22 19,10 13,10" />;
      case 'ice':
        return <polygon points="12,2.5 20,7.2 20,16.8 12,21.5 4,16.8 4,7.2" />;
      case 'metal':
        return <rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(45 12 12)" />;
      case 'dark':
        return <path d="M16.5 4.5A8 8 0 1 0 19.5 16a6.5 6.5 0 0 1-3-11.5Z" />;
      case 'light':
        return <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3Z" />;
      case 'war':
        return <path d="M12 3 19 6.5v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6.5Z" />;
      case 'pure':
        return <circle cx="12" cy="12" r="7.5" />;
      case 'wind':
        return <path d="M4 9h11a2.5 2.5 0 1 0-2.5-2.5M3 13h14.5a2.5 2.5 0 1 1-2.5 2.5M6 17h7" />;
      case 'time':
        return <path d="M7 4h10M7 20h10M8 4c0 4.5 4 5.5 4 8s-4 3.5-4 8M16 4c0 4.5-4 5.5-4 8s4 3.5 4 8" />;
      case 'legend':
        return <polygon points="12,3 15,9 21,9.8 16.5,14 17.8,20.5 12,17.3 6.2,20.5 7.5,14 3,9.8 9,9" />;
      case 'primal':
        return <path d="M6 19c1.5-5 4.5-9.5 11.5-13.5-1.5 5-1.5 9.5-4 13.5Z" />;
      case 'chaos':
        return <path d="M5 5l14 14M19 5 5 19M12 3v18" />;
      case 'magic':
        return <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" />;
      case 'soul':
        return <path d="M12 4c3.5 3.5 5.5 6.8 5.5 9.5a5.5 5.5 0 1 1-11 0C6.5 10.8 8.5 7.5 12 4Z" />;
      case 'beauty':
        return <polygon points="12,3.5 20,10 12,20.5 4,10" />;
      case 'dream':
        return <path d="M12 4.5a7.5 7.5 0 1 0 7.5 7.5c0-.6-.1-1.2-.2-1.8A5.5 5.5 0 0 1 12 4.5Z" />;
      case 'happy':
        return <path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20Z" />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {renderShape()}
    </svg>
  );
};
