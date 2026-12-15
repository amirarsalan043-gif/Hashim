import React from 'react';
import type { Lang, StoryIllustrationKind } from '../../types/game';
import { formatNumber } from '../../utils/format';

interface StorySceneProps {
  scene: StoryIllustrationKind;
  lang: Lang;
}

export const StoryScene: React.FC<StorySceneProps> = ({ scene, lang }) => {
  switch (scene) {
    case 'snail-well':
      return (
        <svg viewBox="0 0 280 150" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="150" rx="16" fill="#EDF5F3" />
          {/* Well shaft */}
          <rect x="92" y="22" width="96" height="118" fill="#FFFDF8" stroke="#6E4726" strokeWidth="4" />
          <rect x="78" y="14" width="124" height="14" rx="5" fill="#A97447" stroke="#5C3A1E" strokeWidth="2.5" />
          {/* Depth marker */}
          <line x1="210" y1="24" x2="210" y2="136" stroke="#0F5C5C" strokeWidth="2.5" strokeDasharray="4 4" />
          <text x="242" y="84" textAnchor="middle" fill="#0F5C5C" fontSize="13" fontWeight="800">
            {lang === 'fa' ? `${formatNumber(10, lang)} متر` : '10m'}
          </text>
          {/* Snail */}
          <ellipse cx="136" cy="126" rx="18" ry="8" fill="#84A98C" stroke="#2F3E46" strokeWidth="2" />
          <circle cx="130" cy="116" r="11" fill="#D98A1C" stroke="#6E4726" strokeWidth="2" />
          <circle cx="130" cy="116" r="5" fill="none" stroke="#6E4726" strokeWidth="1.8" />
          {/* Up / down arrows */}
          <text x="50" y="64" textAnchor="middle" fill="#1E8449" fontSize="13" fontWeight="800">
            {lang === 'fa' ? 'روز: ۳+ ☀️' : 'Day: +3 ☀️'}
          </text>
          <text x="50" y="92" textAnchor="middle" fill="#C84B31" fontSize="13" fontWeight="800">
            {lang === 'fa' ? 'شب: ۲− 🌙' : 'Night: −2 🌙'}
          </text>
        </svg>
      );

    case 'socks-drawer':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#22252A" />
          {/* Drawer outline */}
          <rect x="26" y="20" width="228" height="100" rx="12" fill="#323740" stroke="#64748B" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* Blue socks */}
          {[56, 86, 116].map((x) => (
            <path key={x} d={`M ${x} 42 L ${x + 12} 42 L ${x + 12} 76 L ${x + 24} 84 L ${x + 18} 94 L ${x} 84 Z`} fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
          ))}
          {/* White socks */}
          {[162, 192, 222].map((x) => (
            <path key={x} d={`M ${x} 42 L ${x + 12} 42 L ${x + 12} 76 L ${x + 24} 84 L ${x + 18} 94 L ${x} 84 Z`} fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          ))}
          <text x="140" y="114" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            {lang === 'fa' ? 'اتاق تاریک است! 🌙' : 'Dark room — no peeking! 🌙'}
          </text>
        </svg>
      );

    case 'brothers-age':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FDF3E1" />
          {/* Timeline bar */}
          <line x1="34" y1="74" x2="246" y2="74" stroke="#D98A1C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="74" r="10" fill="#0F5C5C" />
          <circle cx="208" cy="74" r="10" fill="#C84B31" />
          <text x="72" y="42" textAnchor="middle" fill="#0F5C5C" fontSize="14" fontWeight="800">
            {lang === 'fa' ? 'قبلاً: ۶ و ۳ ساله' : 'Then: 6 & 3 yrs'}
          </text>
          <text x="208" y="42" textAnchor="middle" fill="#C84B31" fontSize="14" fontWeight="800">
            {lang === 'fa' ? 'حالا: ۴۰ و ؟' : 'Now: 40 & ?'}
          </text>
          <text x="140" y="112" textAnchor="middle" fill="#5F584F" fontSize="12.5" fontWeight="700">
            {lang === 'fa' ? 'گذر سال‌ها برای هر دو یکسان است' : 'Time passes equally for both!'}
          </text>
        </svg>
      );

    case 'water-pond':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#E6F4F4" />
          <ellipse cx="140" cy="80" rx="95" ry="44" fill="#67B7B7" stroke="#0F5C5C" strokeWidth="3" />
          {/* Half covered lily pads */}
          <path d="M 140 36 A 95 44 0 0 0 140 124 Z" fill="#2E9E5B" fillOpacity="0.85" />
          <circle cx="105" cy="75" r="14" fill="#1E8449" stroke="#145A32" strokeWidth="2" />
          <circle cx="80" cy="90" r="11" fill="#27AE60" stroke="#145A32" strokeWidth="2" />
          <text x="188" y="84" textAnchor="middle" fill="#FFFDF8" fontSize="22" fontWeight="900">?</text>
          <text x="140" y="24" textAnchor="middle" fill="#0F5C5C" fontSize="13" fontWeight="800">
            {lang === 'fa' ? 'هر روز ۲ برابر — روز ۱۰ کاملاً پُر' : 'Doubles daily — Full on Day 10'}
          </text>
        </svg>
      );

    case 'tea-sharing':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FAF0E1" />
          <text x="140" y="64" textAnchor="middle" fontSize="42">🫖  ☕  🧁</text>
          <text x="140" y="108" textAnchor="middle" fill="#5C3A1E" fontSize="13.5" fontWeight="800">
            {lang === 'fa' ? 'قوری و استکان کنار هم ۵۵ افغانی' : 'Teapot + Cup together = $11'}
          </text>
        </svg>
      );

    case 'coins-change':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FDF3E1" />
          {[74, 118, 162, 206].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="64" r="20" fill="#F4B942" stroke="#9A6708" strokeWidth="2.5" />
              <text x={cx} y="70" textAnchor="middle" fill="#6E4726" fontSize="16" fontWeight="900">
                {i < 2 ? formatNumber(5, lang) : formatNumber(1, lang)}
              </text>
            </g>
          ))}
          <text x="140" y="114" textAnchor="middle" fill="#5C3A1E" fontSize="13" fontWeight="700">
            {lang === 'fa' ? 'سکه ۵ تایی و سکه ۱ تایی' : 'Coins of 5 and 1'}
          </text>
        </svg>
      );

    case 'candle-wind':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#272522" />
          {[42, 76, 110, 144, 178, 212, 246].map((x, idx) => (
            <g key={idx}>
              <rect x={x - 6} y="62" width="12" height="52" rx="3" fill="#FFFDF8" stroke="#D1C7B7" strokeWidth="1.5" />
              {idx < 5 ? (
                <path d={`M ${x} 42 C ${x - 6} 50 ${x - 4} 58 ${x} 60 C ${x + 4} 58 ${x + 6} 50 ${x} 42 Z`} fill="#F59E0B" />
              ) : (
                <path d={`M ${x} 54 Q ${x + 6} 46 ${x + 2} 38`} stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
              )}
            </g>
          ))}
          <text x="140" y="26" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700">
            {lang === 'fa' ? '۷ شمع روشن بود، ۲ تا خاموش شد...' : '7 lit candles, 2 blown out...'}
          </text>
        </svg>
      );

    case 'stairs-floors':
      return (
        <svg viewBox="0 0 280 145" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="145" rx="16" fill="#EDF5F3" />
          {[0, 1, 2, 3].map((f) => (
            <g key={f}>
              <rect x="64" y={108 - f * 26} width="152" height="24" fill={f === 0 ? '#E6DDD0' : '#FFFFFF'} stroke="#0F5C5C" strokeWidth="2" />
              <text x="140" y={124 - f * 26} textAnchor="middle" fill="#1E1B18" fontSize="12" fontWeight="700">
                {lang === 'fa' ? `طبقه ${formatNumber(f + 1, lang)}` : `Floor ${f + 1}`}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'bus-stops':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FDF3E1" />
          <rect x="68" y="34" width="144" height="62" rx="12" fill="#0F5C5C" stroke="#083636" strokeWidth="2.5" />
          <rect x="82" y="46" width="32" height="22" rx="4" fill="#E6F4F4" />
          <rect x="122" y="46" width="32" height="22" rx="4" fill="#E6F4F4" />
          <rect x="162" y="46" width="36" height="22" rx="4" fill="#E6F4F4" />
          <circle cx="96" cy="98" r="11" fill="#1E1B18" />
          <circle cx="184" cy="98" r="11" fill="#1E1B18" />
          <text x="140" y="128" textAnchor="middle" fill="#5F584F" fontSize="12.5" fontWeight="700">
            {lang === 'fa' ? 'مسافران در هر ایستگاه تغییر می‌کنند' : 'Passengers get on and off at each stop'}
          </text>
        </svg>
      );

    case 'apples-basket':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FDF3E1" />
          <path d="M 78 66 L 202 66 L 186 116 L 94 116 Z" fill="#C68E53" stroke="#6E4726" strokeWidth="3" strokeLinejoin="round" />
          {[102, 126, 150, 174].map((cx) => (
            <circle key={cx} cx={cx} cy="56" r="14" fill="#E03E36" stroke="#8B1D18" strokeWidth="2" />
          ))}
          <circle cx="138" cy="36" r="14" fill="#E03E36" stroke="#8B1D18" strokeWidth="2" />
        </svg>
      );

    case 'watch-chime':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#EDF5F3" />
          <circle cx="140" cy="68" r="42" fill="#FFFDF8" stroke="#0F5C5C" strokeWidth="4" />
          <line x1="140" y1="68" x2="140" y2="38" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
          <line x1="140" y1="68" x2="162" y2="68" stroke="#C84B31" strokeWidth="3.5" strokeLinecap="round" />
          <text x="64" y="68" fontSize="24">🔔</text>
          <text x="200" y="68" fontSize="24">🔔</text>
        </svg>
      );

    case 'family-sisters':
      return (
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] mx-auto">
          <rect x="0" y="0" width="280" height="140" rx="16" fill="#FDF3E1" />
          {[62, 102, 142, 182].map((x) => (
            <g key={x}>
              <circle cx={x} cy="56" r="13" fill="#F6CCA6" stroke="#6E4726" strokeWidth="2" />
              <path d={`M ${x - 14} 96 C ${x - 14} 74 ${x + 14} 74 ${x + 14} 96 Z`} fill="#0F5C5C" />
            </g>
          ))}
          {/* One sister */}
          <circle cx="226" cy="56" r="13" fill="#F6CCA6" stroke="#6E4726" strokeWidth="2" />
          <path d="M 212 96 C 212 74 240 74 240 96 Z" fill="#C84B31" />
          <text x="140" y="124" textAnchor="middle" fill="#5F584F" fontSize="12.5" fontWeight="700">
            {lang === 'fa' ? 'پدر، مادر و فرزندان در یک خانه' : 'One family, one roof!'}
          </text>
        </svg>
      );
  }
};
