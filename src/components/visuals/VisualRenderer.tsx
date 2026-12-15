import React from 'react';
import type { BalanceScaleRow, Lang, SequenceItem, VisualScene } from '../../types/game';
import { formatNumber, t } from '../../utils/format';
import { SvgItem } from './SvgItems';
import { CountingScene } from './CountingScenes';
import { StoryScene } from './StoryScenes';

interface VisualRendererProps {
  visual: VisualScene;
  lang: Lang;
  compact?: boolean;
}

function DominoPipGrid({ value }: { value: number }) {
  const layouts: Record<number, Array<[number, number]>> = {
    0: [],
    1: [[1, 1]],
    2: [[0, 0], [2, 2]],
    3: [[0, 0], [1, 1], [2, 2]],
    4: [[0, 0], [2, 0], [0, 2], [2, 2]],
    5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
    6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
  };
  const pips = layouts[value] ?? [];
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8">
      {pips.map(([c, r], idx) => (
        <circle key={idx} cx={8 + c * 10} cy={8 + r * 10} r="3.4" fill="#1E1B18" />
      ))}
    </svg>
  );
}

function MiniClock({ hour, minute = 0 }: { hour: number; minute?: number }) {
  const hAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);
  const mAngle = (minute * 6 - 90) * (Math.PI / 180);
  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12">
      <circle cx="28" cy="28" r="24" fill="#FFFDF8" stroke="#0F5C5C" strokeWidth="3" />
      <line x1="28" y1="7" x2="28" y2="11" stroke="#1E1B18" strokeWidth="2" />
      <line x1="49" y1="28" x2="45" y2="28" stroke="#1E1B18" strokeWidth="2" />
      <line x1="28" y1="49" x2="28" y2="45" stroke="#1E1B18" strokeWidth="2" />
      <line x1="7" y1="28" x2="11" y2="28" stroke="#1E1B18" strokeWidth="2" />
      <line
        x1="28"
        y1="28"
        x2={28 + Math.cos(mAngle) * 15}
        y2={28 + Math.sin(mAngle) * 15}
        stroke="#5F584F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="28"
        x2={28 + Math.cos(hAngle) * 10}
        y2={28 + Math.sin(hAngle) * 10}
        stroke="#C84B31"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="28" cy="28" r="2.6" fill="#1E1B18" />
    </svg>
  );
}

function DotCluster({ count, shape = 'square' }: { count: number; shape?: 'triangle' | 'square' | 'row' }) {
  const dots: Array<[number, number]> = [];
  if (shape === 'square') {
    const side = Math.round(Math.sqrt(count));
    const gap = 36 / Math.max(side, 1);
    for (let r = 0; r < side; r++) {
      for (let c = 0; c < side; c++) {
        dots.push([10 + c * gap + gap / 2, 10 + r * gap + gap / 2]);
      }
    }
  } else if (shape === 'triangle') {
    let remaining = count;
    let row = 1;
    const rows: number[] = [];
    while (remaining > 0) {
      const take = Math.min(row, remaining);
      rows.push(take);
      remaining -= take;
      row++;
    }
    const rowGap = 38 / Math.max(rows.length, 1);
    rows.forEach((n, rIdx) => {
      const y = 10 + rIdx * rowGap + rowGap / 2;
      const spacing = 10;
      const startX = 28 - ((n - 1) * spacing) / 2;
      for (let i = 0; i < n; i++) {
        dots.push([startX + i * spacing, y]);
      }
    });
  } else {
    for (let i = 0; i < count; i++) {
      dots.push([10 + (i % 4) * 12, 16 + Math.floor(i / 4) * 12]);
    }
  }

  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12">
      {dots.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#0F5C5C" />
      ))}
    </svg>
  );
}

function BalanceScaleView({ scale, lang }: { scale: BalanceScaleRow; lang: Lang }) {
  const renderPanItems = (items: BalanceScaleRow['left']) => (
    <div className="flex flex-wrap items-center justify-center gap-1 min-h-[42px] px-1.5">
      {items.map((entry, idx) => {
        if (entry.unknown) {
          return (
            <span
              key={idx}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FDF3E1] border-2 border-[#D98A1C] text-[#B4690E] text-xl font-black"
            >
              ؟
            </span>
          );
        }
        if (entry.num !== undefined) {
          return (
            <span
              key={idx}
              className="inline-flex items-center justify-center min-w-[36px] h-9 px-2 rounded-lg bg-[#0F5C5C] text-white text-base font-extrabold shadow-xs"
            >
              {formatNumber(entry.num, lang)}
            </span>
          );
        }
        if (entry.item) {
          const cnt = entry.count ?? 1;
          return (
            <div key={idx} className="flex items-center gap-0.5">
              {Array.from({ length: cnt }).map((_, j) => (
                <SvgItem key={j} item={entry.item!} size={cnt >= 3 ? 28 : 34} />
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );

  return (
    <div
      className={`rounded-2xl px-3 py-2.5 border ${
        scale.highlight
          ? 'bg-[#FDF8EE] border-[#D98A1C]/60 shadow-xs'
          : 'bg-[#FAF6EE]/80 border-[#E7DEC9]'
      }`}
    >
      <div className="math-ltr flex items-end justify-between gap-2">
        <div className="flex-1 flex flex-col items-center">
          {renderPanItems(scale.left)}
          <div className="w-full h-2 rounded-full bg-gradient-to-b from-[#C79B52] to-[#8F6526] mt-1" />
        </div>
        <div className="flex flex-col items-center justify-end pb-0.5 px-1">
          <div className="w-7 h-7 rounded-full bg-[#0F5C5C] text-white flex items-center justify-center text-sm font-black shadow-xs">
            =
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center">
          {renderPanItems(scale.right)}
          <div className="w-full h-2 rounded-full bg-gradient-to-b from-[#C79B52] to-[#8F6526] mt-1" />
        </div>
      </div>
      {/* Beam + Base */}
      <div className="flex flex-col items-center mt-0.5">
        <div className="w-3/4 h-1.5 rounded-full bg-[#8F6526]" />
        <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[12px] border-l-transparent border-r-transparent border-b-[#6E4726]" />
      </div>
    </div>
  );
}

export const VisualRenderer: React.FC<VisualRendererProps> = ({ visual, lang, compact = false }) => {
  switch (visual.type) {
    case 'picture-equation':
      return (
        <div className="space-y-2.5">
          {visual.rows.map((row, idx) => (
            <div
              key={idx}
              className={`math-ltr flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl px-2.5 py-2 border transition-colors ${
                row.highlight
                  ? 'bg-[#FDF5E6] border-[#D98A1C] shadow-xs'
                  : 'bg-[#FAF6EE]/85 border-[#EAE2D3]'
              }`}
            >
              {row.tokens.map((tok, tIdx) => {
                if (tok.kind === 'item') {
                  const cnt = tok.count ?? 1;
                  return (
                    <div key={tIdx} className="relative inline-flex items-center gap-0.5">
                      {Array.from({ length: cnt }).map((_, k) => (
                        <SvgItem
                          key={k}
                          item={tok.item}
                          size={compact ? 34 : cnt > 1 ? 34 : 42}
                        />
                      ))}
                      {tok.badge && (
                        <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-[#0F5C5C] text-white text-[10px] font-bold">
                          {tok.badge}
                        </span>
                      )}
                    </div>
                  );
                }
                if (tok.kind === 'op') {
                  return (
                    <span
                      key={tIdx}
                      className={`text-xl font-black px-0.5 ${
                        tok.symbol === '×' || tok.symbol === '÷'
                          ? 'text-[#C84B31]'
                          : tok.symbol === '='
                            ? 'text-[#0F5C5C]'
                            : 'text-[#5F584F]'
                      }`}
                    >
                      {tok.symbol}
                    </span>
                  );
                }
                if (tok.kind === 'num') {
                  return (
                    <span
                      key={tIdx}
                      className="inline-flex items-center justify-center min-w-[38px] h-10 px-2.5 rounded-xl bg-white border border-[#DDD3C0] text-xl font-extrabold text-[#1E1B18] shadow-2xs"
                    >
                      {formatNumber(tok.value, lang)}
                    </span>
                  );
                }
                return (
                  <span
                    key={tIdx}
                    className="inline-flex items-center justify-center min-w-[44px] h-10 px-3 rounded-xl bg-[#D98A1C] text-white text-2xl font-black shadow-xs"
                  >
                    {lang === 'fa' ? '؟' : '?'}
                  </span>
                );
              })}
            </div>
          ))}
          {visual.note && (
            <p className="text-center text-xs font-semibold text-[#6F665B] pt-0.5">
              {t(visual.note, lang)}
            </p>
          )}
        </div>
      );

    case 'balance-scale':
      return (
        <div className="space-y-2.5">
          {visual.scales.map((sc, i) => (
            <BalanceScaleView key={i} scale={sc} lang={lang} />
          ))}
          {visual.note && (
            <p className="text-center text-xs font-semibold text-[#6F665B] pt-0.5">
              {t(visual.note, lang)}
            </p>
          )}
        </div>
      );

    case 'sequence':
      return (
        <div className="space-y-2">
          <div className="math-ltr flex flex-wrap items-center justify-center gap-2 py-2">
            {visual.items.map((item: SequenceItem, idx) => {
              const isUnknown =
                (item.kind === 'number' && item.value === '?') ||
                (item.kind !== 'number' && item.unknown);

              return (
                <React.Fragment key={idx}>
                  <div
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2.5 py-2 min-w-[54px] min-h-[58px] ${
                      isUnknown
                        ? 'bg-[#FDF3E1] border-[#D98A1C] text-[#B4690E] shadow-xs'
                        : 'bg-white border-[#E4DAC7] text-[#1E1B18]'
                    }`}
                  >
                    {item.kind === 'number' && (
                      <span className="text-xl font-black">
                        {item.value === '?'
                          ? lang === 'fa'
                            ? '؟'
                            : '?'
                          : formatNumber(item.value, lang)}
                      </span>
                    )}
                    {item.kind === 'domino' &&
                      (item.unknown ? (
                        <span className="text-2xl font-black py-2">
                          {lang === 'fa' ? '؟' : '?'}
                        </span>
                      ) : (
                        <div className="flex flex-col items-center">
                          <DominoPipGrid value={item.top} />
                          <div className="w-7 h-0.5 bg-[#8C7B65] my-0.5" />
                          <DominoPipGrid value={item.bottom} />
                        </div>
                      ))}
                    {item.kind === 'clock' &&
                      (item.unknown ? (
                        <span className="text-2xl font-black py-1">
                          {lang === 'fa' ? '؟' : '?'}
                        </span>
                      ) : (
                        <div className="flex flex-col items-center gap-0.5">
                          <MiniClock hour={item.hour} minute={item.minute} />
                          <span className="text-xs font-bold text-[#5F584F]">
                            {formatNumber(item.hour, lang)}:
                            {formatNumber(String(item.minute ?? 0).padStart(2, '0'), lang)}
                          </span>
                        </div>
                      ))}
                    {item.kind === 'dots' &&
                      (item.unknown ? (
                        <span className="text-2xl font-black py-1">
                          {lang === 'fa' ? '؟' : '?'}
                        </span>
                      ) : (
                        <div className="flex flex-col items-center">
                          <DotCluster count={item.count} shape={item.shape} />
                          <span className="text-[11px] font-bold text-[#5F584F]">
                            {formatNumber(item.count, lang)}
                          </span>
                        </div>
                      ))}
                  </div>
                  {idx < visual.items.length - 1 && (
                    <div className="flex flex-col items-center">
                      {visual.showJumps && visual.showJumps[idx] && (
                        <span className="text-[11px] font-extrabold text-[#0F5C5C] bg-[#E6F2F0] px-1.5 py-0.5 rounded-full mb-0.5">
                          {formatNumber(visual.showJumps[idx], lang)}
                        </span>
                      )}
                      <span className="text-[#A89E8E] font-bold text-sm">→</span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          {visual.note && (
            <p className="text-center text-xs font-semibold text-[#6F665B]">
              {t(visual.note, lang)}
            </p>
          )}
        </div>
      );

    case 'counting-shape':
      return (
        <div className="rounded-2xl bg-[#FAF6EE]/80 border border-[#EAE2D3] p-3">
          <CountingScene scene={visual.scene} lang={lang} />
          {visual.caption && (
            <p className="text-center text-xs font-semibold text-[#5F584F] mt-2">
              {t(visual.caption, lang)}
            </p>
          )}
        </div>
      );

    case 'pyramid':
      return (
        <div className="rounded-2xl bg-[#FAF6EE]/80 border border-[#EAE2D3] p-3.5">
          <div className="math-ltr flex flex-col items-center gap-1.5">
            {visual.rows.map((row, rIdx) => (
              <div key={rIdx} className="flex items-center justify-center gap-1.5">
                {row.map((cell, cIdx) => {
                  const isUnknown = cell === '?';
                  return (
                    <div
                      key={cIdx}
                      className={`w-14 h-11 rounded-xl flex items-center justify-center text-lg font-black border-2 shadow-2xs ${
                        isUnknown
                          ? 'bg-[#D98A1C] border-[#B4690E] text-white'
                          : 'bg-white border-[#D6C9B4] text-[#1E1B18]'
                      }`}
                    >
                      {isUnknown ? (lang === 'fa' ? '؟' : '?') : formatNumber(cell, lang)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {visual.note && (
            <p className="text-center text-xs font-semibold text-[#6F665B] mt-2.5">
              {t(visual.note, lang)}
            </p>
          )}
        </div>
      );

    case 'magic-grid':
      return (
        <div className="rounded-2xl bg-[#FAF6EE]/80 border border-[#EAE2D3] p-3.5 flex flex-col items-center">
          {visual.targetSum !== undefined && (
            <div className="mb-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F2F0] text-[#0F5C5C] text-xs font-extrabold">
              <span>
                {lang === 'fa'
                  ? `جمع هر ردیف و ستون = ${formatNumber(visual.targetSum, lang)}`
                  : `Every row & column sums to ${visual.targetSum}`}
              </span>
            </div>
          )}
          <div className="math-ltr inline-grid gap-2" style={{ gridTemplateColumns: `repeat(${visual.grid[0]?.length ?? 3}, minmax(0, 1fr))` }}>
            {visual.grid.flatMap((row, rIdx) =>
              row.map((cell, cIdx) => {
                const isUnknown = cell === '?';
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`w-16 h-14 rounded-2xl flex items-center justify-center text-xl font-black border-2 ${
                      isUnknown
                        ? 'bg-[#D98A1C] border-[#A76209] text-white shadow-sm'
                        : 'bg-white border-[#D6C9B4] text-[#1E1B18]'
                    }`}
                  >
                    {isUnknown ? (lang === 'fa' ? '؟' : '?') : formatNumber(cell, lang)}
                  </div>
                );
              }),
            )}
          </div>
          {visual.note && (
            <p className="text-center text-xs font-semibold text-[#6F665B] mt-2.5">
              {t(visual.note, lang)}
            </p>
          )}
        </div>
      );

    case 'story-card':
      return (
        <div className="rounded-2xl bg-[#FAF6EE]/80 border border-[#EAE2D3] p-3 space-y-2.5">
          <StoryScene scene={visual.scene} lang={lang} />
          {visual.statBadges && visual.statBadges.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {visual.statBadges.map((b, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2D8C5] text-xs font-bold"
                >
                  <span className="text-[#6F665B]">{t(b.label, lang)}:</span>
                  <span className="text-[#0F5C5C] font-extrabold">{t(b.value, lang)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case 'eagle-compare':
      return (
        <div className="space-y-2">
          {visual.pairs.map((p, idx) => (
            <div
              key={idx}
              className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF6EE] border border-[#E5DAC5] p-2.5"
            >
              <div className="flex flex-col items-center gap-1 bg-white rounded-xl p-2 border border-[#EAE2D3]">
                <SvgItem item={p.leftItem} size={46} />
                <span className="text-xs font-extrabold text-[#0F5C5C] text-center">
                  {t(p.leftLabel, lang)}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 bg-[#FDF3E1] rounded-xl p-2 border border-[#D98A1C]/50">
                <SvgItem item={p.rightItem} size={46} />
                <span className="text-xs font-extrabold text-[#B4690E] text-center">
                  {t(p.rightLabel, lang)}
                </span>
              </div>
            </div>
          ))}
        </div>
      );
  }
};
