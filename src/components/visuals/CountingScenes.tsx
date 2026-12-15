import React from 'react';
import type { CountingSceneKind, Lang } from '../../types/game';
import { formatNumber } from '../../utils/format';

interface CountingSceneProps {
  scene: CountingSceneKind;
  lang: Lang;
}

function IsoCube({ gx, gy, gz, ox, oy, s }: { gx: number; gy: number; gz: number; ox: number; oy: number; s: number }) {
  const x = ox + (gx - gy) * s * 0.866;
  const y = oy + (gx + gy) * s * 0.5 - gz * s;
  const dx = s * 0.866;
  const dy = s * 0.5;

  const top = `${x},${y - s} ${x + dx},${y - dy} ${x},${y} ${x - dx},${y - dy}`;
  const left = `${x - dx},${y - dy} ${x},${y} ${x},${y + s} ${x - dx},${y + dy}`;
  const right = `${x + dx},${y - dy} ${x},${y} ${x},${y + s} ${x + dx},${y + dy}`;

  return (
    <g>
      <polygon points={top} fill="#F6D58E" stroke="#5C3A1E" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points={left} fill="#D98A1C" stroke="#5C3A1E" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points={right} fill="#0F5C5C" stroke="#083636" strokeWidth="1.8" strokeLinejoin="round" />
    </g>
  );
}

export const CountingScene: React.FC<CountingSceneProps> = ({ scene, lang }) => {
  switch (scene) {
    case 'triangle-split-3':
      return (
        <svg viewBox="0 0 260 170" className="w-full max-w-[260px] mx-auto">
          <polygon
            points="130,18 28,150 232,150"
            fill="#E6F2F0"
            stroke="#0F5C5C"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <line x1="130" y1="18" x2="96" y2="150" stroke="#0F5C5C" strokeWidth="3" />
          <line x1="130" y1="18" x2="164" y2="150" stroke="#0F5C5C" strokeWidth="3" />
        </svg>
      );

    case 'triangle-2row':
      return (
        <svg viewBox="0 0 260 175" className="w-full max-w-[260px] mx-auto">
          <polygon
            points="130,16 32,156 228,156"
            fill="#FDF3E1"
            stroke="#0F5C5C"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Midpoint inner inverted triangle */}
          <polygon
            points="81,86 179,86 130,156"
            fill="#E6F2F0"
            stroke="#0F5C5C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'square-2x2':
      return (
        <svg viewBox="0 0 200 180" className="w-full max-w-[210px] mx-auto">
          <rect x="30" y="20" width="140" height="140" rx="4" fill="#FDF3E1" stroke="#0F5C5C" strokeWidth="3.5" />
          <line x1="100" y1="20" x2="100" y2="160" stroke="#0F5C5C" strokeWidth="3" />
          <line x1="30" y1="90" x2="170" y2="90" stroke="#0F5C5C" strokeWidth="3" />
        </svg>
      );

    case 'square-3x3':
      return (
        <svg viewBox="0 0 210 186" className="w-full max-w-[220px] mx-auto">
          <rect x="30" y="18" width="150" height="150" rx="4" fill="#E6F2F0" stroke="#0F5C5C" strokeWidth="3.5" />
          <line x1="80" y1="18" x2="80" y2="168" stroke="#0F5C5C" strokeWidth="2.8" />
          <line x1="130" y1="18" x2="130" y2="168" stroke="#0F5C5C" strokeWidth="2.8" />
          <line x1="30" y1="68" x2="180" y2="68" stroke="#0F5C5C" strokeWidth="2.8" />
          <line x1="30" y1="118" x2="180" y2="118" stroke="#0F5C5C" strokeWidth="2.8" />
        </svg>
      );

    case 'square-diagonals':
      return (
        <svg viewBox="0 0 200 180" className="w-full max-w-[210px] mx-auto">
          <rect x="30" y="20" width="140" height="140" fill="#FDF3E1" stroke="#0F5C5C" strokeWidth="3.5" />
          <line x1="30" y1="20" x2="170" y2="160" stroke="#C84B31" strokeWidth="3" />
          <line x1="170" y1="20" x2="30" y2="160" stroke="#C84B31" strokeWidth="3" />
        </svg>
      );

    case 'cubes-stairs-6': {
      // 2x2 base (4 cubes, back corner hidden) + 1 cube on top = 5 cubes!
      // Render painter's order back-to-front, bottom-to-top
      const cubes: Array<[number, number, number]> = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [1, 1, 0],
        [0, 0, 1],
      ];
      return (
        <svg viewBox="0 0 240 185" className="w-full max-w-[240px] mx-auto">
          {cubes.map(([gx, gy, gz], i) => (
            <IsoCube key={i} gx={gx} gy={gy} gz={gz} ox={120} oy={96} s={34} />
          ))}
        </svg>
      );
    }

    case 'cubes-stairs-10': {
      // 3-layer corner pyramid: 6 + 3 + 1 = 10 cubes
      const cubes: Array<[number, number, number]> = [
        // layer 0 (back to front)
        [0, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [2, 0, 0],
        [1, 1, 0],
        [0, 2, 0],
        // layer 1
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 1],
        // layer 2
        [0, 0, 2],
      ];
      return (
        <svg viewBox="0 0 260 205" className="w-full max-w-[255px] mx-auto">
          {cubes.map(([gx, gy, gz], i) => (
            <IsoCube key={i} gx={gx} gy={gy} gz={gz} ox={130} oy={112} s={28} />
          ))}
        </svg>
      );
    }

    case 'log-cuts-5':
      return (
        <svg viewBox="0 0 300 130" className="w-full max-w-[300px] mx-auto">
          {/* Wooden log */}
          <rect x="24" y="48" width="240" height="44" rx="10" fill="#B57B45" stroke="#5C3A1E" strokeWidth="2.8" />
          <ellipse cx="264" cy="70" rx="11" ry="22" fill="#DFB282" stroke="#5C3A1E" strokeWidth="2.8" />
          <ellipse cx="264" cy="70" rx="5" ry="11" fill="none" stroke="#8C5A2B" strokeWidth="1.6" />
          {/* Wood grain */}
          <line x1="50" y1="62" x2="115" y2="62" stroke="#8C5A2B" strokeWidth="2" strokeLinecap="round" />
          <line x1="150" y1="78" x2="225" y2="78" stroke="#8C5A2B" strokeWidth="2" strokeLinecap="round" />
          {/* Little saw above */}
          <path d="M 110 22 L 175 22 L 175 34 L 165 30 L 155 34 L 145 30 L 135 34 L 125 30 L 115 34 L 110 30 Z" fill="#9CA3AF" stroke="#374151" strokeWidth="1.8" />
          <rect x="175" y="18" width="24" height="16" rx="4" fill="#C84B31" stroke="#7F1D1D" strokeWidth="1.8" />
          {/* Goal pill */}
          <rect x="85" y="102" width="130" height="24" rx="12" fill="#0F5C5C" />
          <text x="150" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
            {lang === 'fa' ? 'هدف: ۵ تکه مساوی' : 'Goal: 5 equal pieces'}
          </text>
        </svg>
      );

    case 'fence-posts-6':
      return (
        <svg viewBox="0 0 320 130" className="w-full max-w-[320px] mx-auto">
          {/* Grass strip */}
          <rect x="12" y="96" width="296" height="14" rx="7" fill="#CBE5D0" />
          {/* Horizontal rails */}
          <rect x="24" y="42" width="272" height="8" rx="3" fill="#C68E53" stroke="#6E4726" strokeWidth="1.6" />
          <rect x="24" y="68" width="272" height="8" rx="3" fill="#C68E53" stroke="#6E4726" strokeWidth="1.6" />
          {/* 6 Fence posts */}
          {[28, 81, 134, 187, 240, 293].map((x, idx) => (
            <g key={idx}>
              <path
                d={`M ${x - 7} 32 L ${x} 22 L ${x + 7} 32 L ${x + 7} 102 L ${x - 7} 102 Z`}
                fill="#A97447"
                stroke="#5C3A1E"
                strokeWidth="2"
              />
            </g>
          ))}
          {/* Gap label between post 1 and 2 */}
          <line x1="36" y1="16" x2="73" y2="16" stroke="#C84B31" strokeWidth="2.2" />
          <circle cx="36" cy="16" r="2.5" fill="#C84B31" />
          <circle cx="73" cy="16" r="2.5" fill="#C84B31" />
          <text x="54.5" y="12" textAnchor="middle" fill="#C84B31" fontSize="12" fontWeight="800">
            {lang === 'fa' ? `${formatNumber(2, lang)} متر` : '2m'}
          </text>
          <text x="160" y="124" textAnchor="middle" fill="#5F584F" fontSize="12" fontWeight="700">
            {lang === 'fa' ? '۶ تیرک چوبی — فاصله هر دو تیرک ۲ متر' : '6 fence posts — 2m between each pair'}
          </text>
        </svg>
      );

    case 'handshakes-4':
    case 'handshakes-5': {
      const count = scene === 'handshakes-4' ? 4 : 5;
      const points = Array.from({ length: count }, (_, i) => {
        const angle = (i * 2 * Math.PI) / count - Math.PI / 2;
        return {
          x: 130 + Math.cos(angle) * 62,
          y: 86 + Math.sin(angle) * 54,
        };
      });
      return (
        <svg viewBox="0 0 260 172" className="w-full max-w-[260px] mx-auto">
          {/* Dashed table */}
          <ellipse cx="130" cy="86" rx="34" ry="26" fill="#FDF3E1" stroke="#D98A1C" strokeWidth="2.2" />
          <text x="130" y="91" textAnchor="middle" fontSize="20">🫖</text>
          {/* People nodes */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="17" fill="#0F5C5C" stroke="#083636" strokeWidth="2" />
              <circle cx={p.x} cy={p.y - 3} r="5.5" fill="#F6CCA6" />
              <path d={`M ${p.x - 8} ${p.y + 10} C ${p.x - 8} ${p.y + 4} ${p.x + 8} ${p.y + 4} ${p.x + 8} ${p.y + 10}`} fill="#FDF3E1" />
            </g>
          ))}
        </svg>
      );
    }
  }
};
