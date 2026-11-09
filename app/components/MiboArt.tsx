import type {CharmKind} from '~/lib/mibo';

const COCOA = '#4A2E28';
const WHITE = '#FFFFFF';
const CANDY = '#EC4F8F';
const RASPBERRY = '#C2185B';
const GOLD = '#D4A64A';

/** Placeholder charm illustrations, drawn to echo the real Mibo Café pieces. */
export function CharmArt({
  kind,
  color,
  className,
}: {
  kind: CharmKind;
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {renderCharm(kind, color)}
    </svg>
  );
}

function Face({eyesY, cheeksY, mouthY}: {eyesY: number; cheeksY: number; mouthY: number}) {
  return (
    <>
      <circle cx="48" cy={eyesY} r="4.5" fill={COCOA} />
      <circle cx="72" cy={eyesY} r="4.5" fill={COCOA} />
      <ellipse cx="39" cy={cheeksY} rx="6" ry="4" fill={CANDY} opacity={0.55} />
      <ellipse cx="81" cy={cheeksY} rx="6" ry="4" fill={CANDY} opacity={0.55} />
      <path
        d={`M54 ${mouthY} Q60 ${mouthY + 6} 66 ${mouthY}`}
        stroke={COCOA}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function renderCharm(kind: CharmKind, color: string) {
  switch (kind) {
    case 'octopus':
      return (
        <>
          <path
            d="M22 70 C22 40 40 24 60 24 C80 24 98 40 98 70 L98 78 C92 92 86 82 80 92 C74 102 68 88 60 98 C52 88 46 102 40 92 C34 82 28 92 22 78 Z"
            fill={color}
          />
          <ellipse cx="42" cy="46" rx="8" ry="5" fill={WHITE} opacity={0.5} />
          <circle cx="46" cy="30" r="11" fill={WHITE} />
          <circle cx="60" cy="24" r="13" fill={WHITE} />
          <circle cx="74" cy="30" r="11" fill={WHITE} />
          <circle cx="60" cy="12" r="6" fill={RASPBERRY} />
          <Face eyesY={60} cheeksY={68} mouthY={69} />
        </>
      );
    case 'bear':
      return (
        <>
          <circle cx="32" cy="42" r="15" fill={color} />
          <circle cx="88" cy="42" r="15" fill={color} />
          <circle cx="32" cy="42" r="7" fill={WHITE} opacity={0.55} />
          <circle cx="88" cy="42" r="7" fill={WHITE} opacity={0.55} />
          <circle cx="60" cy="70" r="38" fill={color} />
          <ellipse cx="60" cy="84" rx="15" ry="11" fill="#FFF6EE" />
          <ellipse cx="60" cy="80" rx="5.5" ry="4" fill={COCOA} />
          <circle cx="46" cy="66" r="4.5" fill={COCOA} />
          <circle cx="74" cy="66" r="4.5" fill={COCOA} />
          <ellipse cx="38" cy="78" rx="6" ry="4" fill={CANDY} opacity={0.5} />
          <ellipse cx="82" cy="78" rx="6" ry="4" fill={CANDY} opacity={0.5} />
          <circle cx="52" cy="36" r="9" fill={WHITE} />
          <circle cx="66" cy="34" r="10" fill={WHITE} />
          <rect x="56" y="26" width="7" height="3" rx="1.5" fill={GOLD} />
        </>
      );
    case 'cupcake':
      return (
        <>
          <path d="M30 66 L90 66 L82 110 L38 110 Z" fill={color} />
          <path
            d="M44 66 L47 110 M56 66 L57 110 M66 66 L65 110 M78 66 L74 110"
            stroke={WHITE}
            strokeWidth="3"
            opacity={0.5}
          />
          <ellipse cx="60" cy="64" rx="34" ry="12" fill={WHITE} />
          <ellipse cx="60" cy="50" rx="26" ry="12" fill={WHITE} />
          <ellipse cx="60" cy="38" rx="16" ry="10" fill={WHITE} />
          <circle cx="60" cy="24" r="8" fill={RASPBERRY} />
          <path
            d="M60 16 Q64 8 70 6"
            stroke={COCOA}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="44" y="52" width="7" height="3" rx="1.5" fill="#9FD3E6" />
          <rect x="68" y="46" width="7" height="3" rx="1.5" fill={CANDY} />
          <rect x="56" y="60" width="7" height="3" rx="1.5" fill="#A3BF45" />
        </>
      );
    case 'candle':
      return (
        <>
          <rect x="28" y="50" width="64" height="60" rx="12" fill={color} />
          <path
            d="M40 56 L40 106 M52 56 L52 106 M64 56 L64 106 M76 56 L76 106"
            stroke={WHITE}
            strokeWidth="3"
            opacity={0.45}
          />
          <path
            d="M26 54 C26 40 94 40 94 54 C94 62 86 58 82 64 C78 70 72 60 66 66 C60 72 54 60 48 66 C42 72 36 60 32 64 C28 66 26 60 26 54 Z"
            fill={WHITE}
          />
          <circle cx="40" cy="50" r="2" fill={CANDY} />
          <circle cx="70" cy="47" r="2" fill="#9FD3E6" />
          <circle cx="84" cy="52" r="2" fill={GOLD} />
          <path
            d="M60 30 L60 44"
            stroke={COCOA}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M60 12 C67 20 67 29 60 31 C53 29 53 20 60 12 Z" fill={GOLD} />
        </>
      );
    case 'heart':
      return (
        <>
          <path
            d="M60 41 C60 28 70 18 82 10"
            stroke={GOLD}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M60 106 C30 86 18 68 18 52 C18 38 28 30 40 30 C49 30 56 35 60 42 C64 35 71 30 80 30 C92 30 102 38 102 52 C102 68 90 86 60 106 Z"
            fill={color}
          />
          <ellipse cx="38" cy="48" rx="8" ry="5" fill={WHITE} opacity={0.5} />
          <circle cx="60" cy="48" r="5" fill="#FFF6EE" />
          <circle cx="44" cy="66" r="2.5" fill={WHITE} />
          <circle cx="78" cy="62" r="2.5" fill={WHITE} />
          <circle cx="62" cy="80" r="2.5" fill={WHITE} />
        </>
      );
    case 'keychain':
      return (
        <>
          <circle cx="60" cy="16" r="10" fill="none" stroke={GOLD} strokeWidth="4" />
          <path
            d="M60 26 L60 38"
            stroke={GOLD}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="24" y="38" width="72" height="68" rx="28" fill={color} />
          <path
            d="M28 56 C28 44 40 38 60 38 C80 38 92 44 92 56 C86 60 82 52 76 58 C70 64 66 54 60 60 C54 66 50 54 44 60 C38 64 34 54 28 56 Z"
            fill={WHITE}
          />
          <Face eyesY={74} cheeksY={84} mouthY={83} />
        </>
      );
  }
}

/** The Mibo octopus, used as the logo mark until a real logo exists. */
export function LogoMark({className}: {className?: string}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <path
        d="M22 70 C22 40 40 24 60 24 C80 24 98 40 98 70 L98 78 C92 92 86 82 80 92 C74 102 68 88 60 98 C52 88 46 102 40 92 C34 82 28 92 22 78 Z"
        fill={CANDY}
      />
      <circle cx="46" cy="30" r="11" fill={WHITE} />
      <circle cx="60" cy="24" r="13" fill={WHITE} />
      <circle cx="74" cy="30" r="11" fill={WHITE} />
      <circle cx="48" cy="60" r="4.5" fill={COCOA} />
      <circle cx="72" cy="60" r="4.5" fill={COCOA} />
      <path
        d="M54 69 Q60 75 66 69"
        stroke={COCOA}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20 L16 16" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21 C4 16 8 14 12 14 C16 14 20 16 20 21" />
    </svg>
  );
}

export function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke}>
      <path d="M5 8 H19 L18 21 H6 Z" />
      <path d="M9 8 V6 C9 4 10.5 3 12 3 C13.5 3 15 4 15 6 V8" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke}>
      <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M8 5 L19 12 L8 19 Z" />
    </svg>
  );
}

export function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke}>
      <path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" />
    </svg>
  );
}

/** Scalloped "piped frosting" divider between sections. */
export function Wave({color, flip = false}: {color: string; flip?: boolean}) {
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={flip ? 'mibo-wave mibo-wave--flip' : 'mibo-wave'}
    >
      <path
        d="M0 40 L0 20 Q60 0 120 20 T240 20 T360 20 T480 20 T600 20 T720 20 T840 20 T960 20 T1080 20 T1200 20 T1320 20 T1440 20 L1440 40 Z"
        style={{fill: color}}
      />
    </svg>
  );
}
