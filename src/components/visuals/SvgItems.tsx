import React from 'react';
import type { SvgItemKey } from '../../types/game';

interface SvgItemProps {
  item: SvgItemKey;
  size?: number;
  className?: string;
}

function ClockFace({ hour, size }: { hour: number; size: number }) {
  const angle = ((hour % 12) * 30 - 90) * (Math.PI / 180);
  const hx = 32 + Math.cos(angle) * 12;
  const hy = 32 + Math.sin(angle) * 12;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="27" fill="#FFFDF8" stroke="#0F5C5C" strokeWidth="4" />
      <circle cx="32" cy="32" r="23" stroke="#E5DDD0" strokeWidth="1.5" />
      {/* 12, 3, 6, 9 major ticks */}
      <line x1="32" y1="8" x2="32" y2="13" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="56" y1="32" x2="51" y2="32" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="32" y1="56" x2="32" y2="51" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="8" y1="32" x2="13" y2="32" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
      {/* Minor ticks */}
      {[1, 2, 4, 5, 7, 8, 10, 11].map((h) => {
        const a = (h * 30 - 90) * (Math.PI / 180);
        return (
          <circle
            key={h}
            cx={32 + Math.cos(a) * 20.5}
            cy={32 + Math.sin(a) * 20.5}
            r="1.5"
            fill="#8D857B"
          />
        );
      })}
      {/* Minute hand pointing to 12 */}
      <line x1="32" y1="32" x2="32" y2="14" stroke="#5F584F" strokeWidth="2.4" strokeLinecap="round" />
      {/* Hour hand */}
      <line x1="32" y1="32" x2={hx} y2={hy} stroke="#C84B31" strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3.4" fill="#1E1B18" />
    </svg>
  );
}

function FlowerPetals({ petals, size }: { petals: number; size: number }) {
  const angles = Array.from({ length: petals }, (_, i) => (i * 360) / petals);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {angles.map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="14"
          rx="6.2"
          ry="11"
          fill="#F5A623"
          stroke="#C57B0A"
          strokeWidth="1.8"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="10.5" fill="#6D3B1A" stroke="#49240D" strokeWidth="2" />
      <circle cx="29" cy="29" r="1.5" fill="#D98A1C" />
      <circle cx="35" cy="30" r="1.5" fill="#D98A1C" />
      <circle cx="32" cy="35" r="1.5" fill="#D98A1C" />
    </svg>
  );
}

function BananaBunch({ count, size }: { count: number; size: number }) {
  const offsets =
    count === 4
      ? [-13, -4, 5, 14]
      : count === 3
        ? [-10, 0, 10]
        : [-6, 6];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Stem crown */}
      <rect x="26" y="7" width="12" height="7" rx="3" fill="#7A5220" />
      {offsets.map((dx, i) => (
        <path
          key={i}
          d={`M ${32 + dx * 0.45} 14 C ${22 + dx} 26, ${21 + dx} 44, ${30 + dx} 55 C ${35 + dx} 52, ${36 + dx} 33, ${34 + dx * 0.5} 14 Z`}
          fill="#FFD147"
          stroke="#B7791F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

function Sneaker({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M 8 36 L 14 20 C 16 17 20 18 23 22 C 26 26 32 27 42 28 C 48 29 52 33 52 38 L 8 38 Z"
        fill="#D6453A"
        stroke="#7F1D1D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="7" y="37" width="46" height="6" rx="3" fill="#FFFDF8" stroke="#7F1D1D" strokeWidth="2" />
      <line x1="22" y1="24" x2="26" y2="22" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="26" y1="27" x2="30" y2="25" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15" cy="31" r="2.2" fill="#FFFDF8" />
    </g>
  );
}

function ManCharacter({
  hasHat,
  hasGlasses,
  size,
}: {
  hasHat: boolean;
  hasGlasses: boolean;
  size: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Shoulders */}
      <path d="M 14 58 C 14 46 50 46 50 58" fill="#0F5C5C" stroke="#083A3A" strokeWidth="2" />
      {/* Face */}
      <circle cx="32" cy="34" r="15" fill="#F6CCA6" stroke="#8C5A34" strokeWidth="2" />
      {/* Gentle beard */}
      <path
        d="M 19 36 C 19 46 25 50 32 50 C 39 50 45 46 45 36 C 42 40 37 42 32 42 C 27 42 22 40 19 36 Z"
        fill="#5A4638"
      />
      {/* Smile */}
      <path d="M 27 43 Q 32 46 37 43" stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <circle cx="26" cy="32" r="2" fill="#1E1B18" />
      <circle cx="38" cy="32" r="2" fill="#1E1B18" />
      {/* Glasses */}
      {hasGlasses && (
        <g>
          <circle cx="26" cy="32" r="5" fill="#E6F4F4" fillOpacity="0.45" stroke="#1E1B18" strokeWidth="2.2" />
          <circle cx="38" cy="32" r="5" fill="#E6F4F4" fillOpacity="0.45" stroke="#1E1B18" strokeWidth="2.2" />
          <line x1="31" y1="32" x2="33" y2="32" stroke="#1E1B18" strokeWidth="2.2" />
        </g>
      )}
      {/* Hat */}
      {hasHat && (
        <g>
          <path d="M 18 22 L 21 10 C 26 7 38 7 43 10 L 46 22 Z" fill="#8B4513" stroke="#4A2207" strokeWidth="2" />
          <rect x="13" y="20" width="38" height="4.5" rx="2.2" fill="#A0522D" stroke="#4A2207" strokeWidth="1.8" />
          <rect x="20" y="16" width="24" height="3.5" fill="#D98A1C" />
        </g>
      )}
    </svg>
  );
}

export const SvgItem: React.FC<SvgItemProps> = ({ item, size = 44, className = '' }) => {
  switch (item) {
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M 32 18 C 24 14 13 20 13 33 C 13 46 22 56 29 56 C 31 56 32 54 32 54 C 32 54 33 56 35 56 C 42 56 51 46 51 33 C 51 20 40 14 32 18 Z"
            fill="#E03E36"
            stroke="#8B1D18"
            strokeWidth="2.2"
          />
          <path d="M 22 26 C 19 30 19 37 21 41" stroke="#FF9B95" strokeWidth="3" strokeLinecap="round" />
          <path d="M 32 18 C 32 12 34 8 37 7" stroke="#6B4423" strokeWidth="3" strokeLinecap="round" />
          <path d="M 33 13 C 40 9 47 11 46 17 C 41 19 35 17 33 13 Z" fill="#2E9E5B" stroke="#195C34" strokeWidth="1.6" />
        </svg>
      );

    case 'pomegranate':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 25 14 L 27 8 L 32 12 L 37 8 L 39 14 Z" fill="#B82538" stroke="#6E101E" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="21" fill="#C92A3E" stroke="#741320" strokeWidth="2.4" />
          <path d="M 22 28 C 19 33 19 40 22 44" stroke="#F48B98" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="39" r="3" fill="#8A1424" />
          <circle cx="43" cy="35" r="2.2" fill="#8A1424" />
          <circle cx="35" cy="45" r="2.4" fill="#8A1424" />
        </svg>
      );

    case 'teacup':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          {/* Saucer */}
          <ellipse cx="32" cy="54" rx="22" ry="5" fill="#E6DDD0" stroke="#8C7B65" strokeWidth="2" />
          {/* Waist-shaped Persian glass cup (Estekan) */}
          <path
            d="M 19 18 L 45 18 C 44 26 41 30 42 38 C 43 44 41 51 32 51 C 23 51 21 44 22 38 C 23 30 20 26 19 18 Z"
            fill="#FFFDF8"
            stroke="#0F5C5C"
            strokeWidth="2.2"
          />
          {/* Rich amber tea inside */}
          <path
            d="M 21 26 L 43 26 C 42 31 40 34 41 39 C 41.5 44 39.5 49 32 49 C 24.5 49 22.5 44 23 39 C 24 34 22 31 21 26 Z"
            fill="#C75D18"
          />
          {/* Golden rim */}
          <line x1="19" y1="20" x2="45" y2="20" stroke="#D98A1C" strokeWidth="2.5" />
          {/* Gentle steam */}
          <path d="M 27 13 Q 25 9 28 6" stroke="#9A8F82" strokeWidth="2" strokeLinecap="round" />
          <path d="M 36 13 Q 38 9 35 6" stroke="#9A8F82" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'teapot':
    case 'teapot-steam':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          {item === 'teapot-steam' && (
            <>
              <path d="M 10 20 Q 8 14 12 10" stroke="#8C8378" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 16 17 Q 15 11 19 8" stroke="#8C8378" strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}
          {/* Spout */}
          <path d="M 19 37 C 11 35 9 28 11 23 L 16 25 C 15 29 17 31 22 32" fill="#136F63" stroke="#0A3F38" strokeWidth="2" />
          {/* Handle */}
          <path d="M 45 27 C 55 27 56 42 45 43" stroke="#0A3F38" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="32" cy="39" rx="16" ry="15" fill="#136F63" stroke="#0A3F38" strokeWidth="2.2" />
          {/* Lid */}
          <path d="M 22 25 C 24 19 40 19 42 25 Z" fill="#D98A1C" stroke="#7A4C0C" strokeWidth="2" />
          <circle cx="32" cy="18" r="3" fill="#D98A1C" stroke="#7A4C0C" strokeWidth="1.8" />
          {/* Decorative motif */}
          <circle cx="32" cy="39" r="5" fill="#FDF3E1" stroke="#D98A1C" strokeWidth="1.8" />
        </svg>
      );

    case 'orange':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="35" r="20" fill="#F38B1C" stroke="#9C5107" strokeWidth="2.2" />
          <circle cx="24" cy="29" r="2" fill="#FFD08E" />
          <circle cx="20" cy="35" r="1.5" fill="#FFD08E" />
          <path d="M 32 15 L 33 9" stroke="#5B3B1E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 33 13 C 40 9 46 12 45 17 C 40 19 35 16 33 13 Z" fill="#2E9E5B" stroke="#195C34" strokeWidth="1.6" />
        </svg>
      );

    case 'watermelon':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 8 34 A 24 24 0 0 0 56 34 Z" fill="#1E7D45" stroke="#104928" strokeWidth="2.2" />
          <path d="M 12 34 A 20 20 0 0 0 52 34 Z" fill="#E8F5E9" />
          <path d="M 15 34 A 17 17 0 0 0 49 34 Z" fill="#E53E49" />
          <circle cx="24" cy="40" r="2" fill="#1E1B18" />
          <circle cx="32" cy="44" r="2" fill="#1E1B18" />
          <circle cx="40" cy="40" r="2" fill="#1E1B18" />
          <circle cx="32" cy="37" r="1.8" fill="#1E1B18" />
        </svg>
      );

    case 'walnut':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <ellipse cx="32" cy="34" rx="18" ry="20" fill="#A97447" stroke="#5C3A1E" strokeWidth="2.4" />
          <line x1="32" y1="15" x2="32" y2="53" stroke="#5C3A1E" strokeWidth="2.2" />
          <path d="M 22 25 Q 26 29 22 34 Q 26 39 22 44" stroke="#6E4726" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 42 25 Q 38 29 42 34 Q 38 39 42 44" stroke="#6E4726" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'lantern':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="9" r="3" stroke="#8C5A08" strokeWidth="2" />
          <path d="M 22 18 L 42 18 L 38 12 L 26 12 Z" fill="#0F5C5C" stroke="#083636" strokeWidth="2" />
          <rect x="20" y="18" width="24" height="30" rx="5" fill="#FDE68A" stroke="#8C5A08" strokeWidth="2.4" />
          <path d="M 32 25 C 28 31 28 37 32 40 C 36 37 36 31 32 25 Z" fill="#F59E0B" />
          <path d="M 18 48 L 46 48 L 42 54 L 22 54 Z" fill="#0F5C5C" stroke="#083636" strokeWidth="2" />
        </svg>
      );

    case 'naan':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <ellipse cx="32" cy="34" rx="23" ry="17" fill="#E8B268" stroke="#8F5B1B" strokeWidth="2.4" />
          <ellipse cx="32" cy="34" rx="17" ry="11" fill="#F2C887" />
          <line x1="22" y1="27" x2="22" y2="41" stroke="#B6792E" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="25" x2="32" y2="43" stroke="#B6792E" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="27" x2="42" y2="41" stroke="#B6792E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'coin':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="32" r="22" fill="#F4B942" stroke="#9A6708" strokeWidth="2.6" />
          <circle cx="32" cy="32" r="16" fill="#FFD56B" stroke="#C58B16" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M 32 22 L 35 29 L 42 30 L 37 35 L 38 42 L 32 38 L 26 42 L 27 35 L 22 30 L 29 29 Z" fill="#B7791F" />
        </svg>
      );

    case 'bag-coins':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 24 14 L 40 14 L 36 22 L 28 22 Z" fill="#C9975B" stroke="#6E491E" strokeWidth="2" />
          <path d="M 26 22 C 14 28 12 46 20 53 C 26 56 38 56 44 53 C 52 46 50 28 38 22 Z" fill="#DDA96B" stroke="#6E491E" strokeWidth="2.2" />
          <rect x="24" y="20" width="16" height="4" rx="2" fill="#C84B31" />
          <circle cx="32" cy="39" r="8" fill="#F4B942" stroke="#8C5A08" strokeWidth="2" />
        </svg>
      );

    case 'weight-box':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 24 22 C 24 14 40 14 40 22" stroke="#374151" strokeWidth="4" fill="none" />
          <path d="M 16 24 L 48 24 L 53 52 L 11 52 Z" fill="#4B5563" stroke="#1F2937" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="23" y="33" width="18" height="10" rx="2" fill="#E5E7EB" />
        </svg>
      );

    case 'kettle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 20 24 C 20 10 44 10 44 24" stroke="#5C3A1E" strokeWidth="3.5" fill="none" />
          <path d="M 18 26 L 46 26 L 51 52 L 13 52 Z" fill="#C87533" stroke="#6E3B10" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M 16 37 L 8 31 L 10 27 L 19 32" fill="#C87533" stroke="#6E3B10" strokeWidth="2" />
        </svg>
      );

    case 'star-tile':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <rect x="14" y="14" width="36" height="36" rx="4" fill="#0F5C5C" stroke="#083A3A" strokeWidth="2" />
          <rect x="14" y="14" width="36" height="36" rx="4" fill="#136F63" stroke="#D98A1C" strokeWidth="2" transform="rotate(45 32 32)" />
          <circle cx="32" cy="32" r="8" fill="#FDF3E1" stroke="#D98A1C" strokeWidth="2" />
        </svg>
      );

    case 'shoe-pair':
      return (
        <svg width={size * 1.18} height={size} viewBox="0 0 80 64" fill="none" className={className}>
          <Sneaker x={2} y={4} scale={0.78} />
          <Sneaker x={28} y={18} scale={0.78} />
        </svg>
      );

    case 'shoe-single':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <Sneaker x={2} y={11} scale={0.96} />
        </svg>
      );

    case 'bananas-4':
      return <BananaBunch count={4} size={size} />;
    case 'bananas-3':
      return <BananaBunch count={3} size={size} />;
    case 'bananas-2':
      return <BananaBunch count={2} size={size} />;

    case 'clock-3':
      return <ClockFace hour={3} size={size} />;
    case 'clock-2':
      return <ClockFace hour={2} size={size} />;
    case 'clock-6':
      return <ClockFace hour={6} size={size} />;
    case 'clock-9':
      return <ClockFace hour={9} size={size} />;

    case 'flower-6':
      return <FlowerPetals petals={6} size={size} />;
    case 'flower-5':
      return <FlowerPetals petals={5} size={size} />;
    case 'flower-4':
      return <FlowerPetals petals={4} size={size} />;

    case 'hat':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 16 42 L 20 18 C 26 14 38 14 44 18 L 48 42 Z" fill="#8B4513" stroke="#4A2207" strokeWidth="2.4" />
          <rect x="8" y="39" width="48" height="7" rx="3.5" fill="#A0522D" stroke="#4A2207" strokeWidth="2.2" />
          <rect x="18" y="33" width="28" height="5" fill="#D98A1C" />
        </svg>
      );

    case 'glasses':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="20" cy="34" r="11" fill="#E6F4F4" stroke="#1E1B18" strokeWidth="3" />
          <circle cx="44" cy="34" r="11" fill="#E6F4F4" stroke="#1E1B18" strokeWidth="3" />
          <path d="M 31 34 Q 32 30 33 34" stroke="#1E1B18" strokeWidth="3" fill="none" />
          <line x1="6" y1="31" x2="9" y2="33" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="31" x2="55" y2="33" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'man-plain':
      return <ManCharacter hasHat={false} hasGlasses={false} size={size} />;
    case 'man-hat':
      return <ManCharacter hasHat={true} hasGlasses={false} size={size} />;
    case 'man-hat-glasses':
      return <ManCharacter hasHat={true} hasGlasses={true} size={size} />;

    case 'hex-3':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#E6F2F0" stroke="#0F5C5C" strokeWidth="2.5" />
          <polygon points="32,14 47,23 47,41 32,50 17,41 17,23" fill="#FDF3E1" stroke="#D98A1C" strokeWidth="2.4" />
          <polygon points="32,22 40,27 40,37 32,42 24,37 24,27" fill="#C84B31" stroke="#7F1D1D" strokeWidth="2" />
        </svg>
      );

    case 'hex-2':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#E6F2F0" stroke="#0F5C5C" strokeWidth="2.5" />
          <polygon points="32,16 46,24 46,40 32,48 18,40 18,24" fill="#FDF3E1" stroke="#D98A1C" strokeWidth="2.4" />
        </svg>
      );

    case 'grapes-6':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 32 10 L 32 18" stroke="#5B3B1E" strokeWidth="3" strokeLinecap="round" />
          <path d="M 33 13 C 40 9 46 11 45 16 C 40 18 35 16 33 13 Z" fill="#2E9E5B" stroke="#195C34" strokeWidth="1.5" />
          {/* 3 + 2 + 1 = 6 clear grapes */}
          {[
            [22, 24],
            [32, 24],
            [42, 24],
            [27, 34],
            [37, 34],
            [32, 44],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'grapes-4':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
          <path d="M 32 10 L 32 18" stroke="#5B3B1E" strokeWidth="3" strokeLinecap="round" />
          <path d="M 33 13 C 40 9 46 11 45 16 C 40 18 35 16 33 13 Z" fill="#2E9E5B" stroke="#195C34" strokeWidth="1.5" />
          {/* 2 + 2 = 4 clear grapes */}
          {[
            [26, 25],
            [38, 25],
            [26, 37],
            [38, 37],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          ))}
        </svg>
      );
  }
};
