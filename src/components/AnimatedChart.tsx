import React, { useContext, useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { ChartConfig, ChartKind } from '../types/presentation';
import { computeChartScale, formatViNumber } from '../utils/presentation';
import { ExportStaticContext } from './AnimatedNumber';

interface AnimatedChartProps {
  config: ChartConfig;
  isEditMode?: boolean;
  onUpdateConfig?: (next: ChartConfig) => void;
}

interface TooltipState {
  title: string;
  items: { name: string; value: string; color: string }[];
  xPercent: number;
  yPercent: number;
}

const FPT_CHART_COLORS = ['#0066B3', '#F37021', '#0DB14B', '#061B3A', '#64748B'] as const;

const CHART_KIND_OPTIONS: { kind: ChartKind; label: string }[] = [
  { kind: 'grouped-bar', label: 'Cột đứng' },
  { kind: 'horizontal-bar', label: 'Cột ngang' },
  { kind: 'line', label: 'Đường' },
  { kind: 'stacked-bar', label: 'Cột chồng' },
  { kind: 'donut', label: 'Tròn Donut' },
  { kind: 'waterfall', label: 'Thác nước' },
];

/** Synchronized count-up progress (0 -> 1) for lively bar-top numbers; immediately 1 in PDF static export */
function useChartCountUp(triggerKey: string, durationMs = 700): number {
  const isStaticExport = useContext(ExportStaticContext);
  const [progress, setProgress] = useState<number>(isStaticExport ? 1 : 0);

  useEffect(() => {
    if (isStaticExport) {
      setProgress(1);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let start: number | null = null;
    setProgress(0);

    const tick = (now: number) => {
      if (start === null) start = now;
      const raw = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(eased);
      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerKey, durationMs, isStaticExport]);

  return isStaticExport ? 1 : progress;
}

export const AnimatedChart: React.FC<AnimatedChartProps> = ({
  config,
  isEditMode = false,
  onUpdateConfig,
}) => {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hiddenSeries, setHiddenSeries] = useState<Record<number, boolean>>({});
  const [replayKey, setReplayKey] = useState<number>(0);

  const decimals = config.decimals ?? 1;
  const width = 760;
  const height = 340;

  const isDonut = config.kind === 'donut' || config.kind === 'donut-bar';

  const visibleSeries = useMemo(() => {
    if (config.kind === 'waterfall' || config.kind === 'horizontal-bar' || isDonut) {
      return config.series.map((s, idx) => ({ series: s, originalIdx: idx }));
    }
    const active = config.series
      .map((s, idx) => ({ series: s, originalIdx: idx }))
      .filter(({ originalIdx }) => !hiddenSeries[originalIdx]);
    return active.length > 0 ? active : [{ series: config.series[0], originalIdx: 0 }];
  }, [config.kind, config.series, hiddenSeries, isDonut]);

  const toggleSeries = (idx: number) => {
    setHiddenSeries((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      const remaining = config.series.filter((_, i) => !next[i]).length;
      if (remaining === 0) return prev;
      return next;
    });
  };

  const dataKey = useMemo(
    () =>
      `${replayKey}-${config.kind}-${visibleSeries
        .map((v) => v.originalIdx)
        .join(',')}-${config.labels.length}-${config.series[0]?.values.join(',')}`,
    [replayKey, config.kind, visibleSeries, config.labels.length, config.series]
  );

  const countUp = useChartCountUp(dataKey, 740);

  const editControlsBar =
    isEditMode && onUpdateConfig ? (
      <div className="mb-3 pb-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Đổi loại biểu đồ">
          {CHART_KIND_OPTIONS.map((opt) => {
            const active =
              config.kind === opt.kind ||
              (opt.kind === 'donut' && config.kind === 'donut-bar');
            return (
              <button
                key={opt.kind}
                type="button"
                onClick={() => onUpdateConfig({ ...config, kind: opt.kind })}
                aria-pressed={active}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0066B3] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Series color quick cycler */}
        <div className="flex items-center gap-1.5">
          {config.series.map((s, sIdx) => (
            <div key={sIdx} className="inline-flex items-center gap-1">
              {FPT_CHART_COLORS.slice(0, 4).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  title={`Đổi màu "${s.name}" sang ${hex}`}
                  aria-label={`Đổi màu chuỗi ${sIdx + 1} sang ${hex}`}
                  onClick={() => {
                    const nextSeries = config.series.map((item, i) =>
                      i === sIdx ? { ...item, color: hex } : item
                    );
                    onUpdateConfig({ ...config, series: nextSeries });
                  }}
                  className={`w-4 h-4 rounded-full cursor-pointer border-2 transition-transform hover:scale-110 ${
                    s.color.toUpperCase() === hex ? 'border-[#061B3A] scale-110' : 'border-white'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ) : null;

  /* ---------------- DONUT CHART ---------------- */
  if (isDonut) {
    const primary = config.series[0];
    if (!primary) return null;
    const rawValues = config.labels.map((_, idx) => Math.abs(primary.values[idx] ?? 0));
    const total = rawValues.reduce((sum, v) => sum + v, 0) || 1;
    const cx = 225;
    const cy = 170;
    const r = 112;
    const circumference = 2 * Math.PI * r;

    let accOffset = 0;
    const slices = config.labels.map((label, idx) => {
      const value = rawValues[idx] ?? 0;
      const share = value / total;
      const segLen = share * circumference;
      const offset = accOffset;
      accOffset += segLen;
      const color = FPT_CHART_COLORS[idx % FPT_CHART_COLORS.length];
      return { label, idx, value, share, segLen, offset, color };
    });

    const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;

    return (
      <div className="relative w-full">
        {editControlsBar}
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-sm font-semibold text-slate-700">{primary.name}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Đơn vị: {config.yAxisUnit}
            </span>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Chạy lại hiệu ứng biểu đồ"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-[#0066B3] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Chạy lại</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7">
            <svg
              key={dataKey}
              viewBox="0 0 450 340"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label={`Biểu đồ tròn ${primary.name}`}
              onMouseLeave={() => {
                setTooltip(null);
                setHoveredIdx(null);
              }}
            >
              <g className="chart-donut-sweep">
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={40}
                />
                {slices.map((sl) => {
                  const isActive = hoveredIdx === sl.idx;
                  const animatedLen = Math.max(0.5, sl.segLen * countUp);
                  return (
                    <circle
                      key={`${sl.label}-${sl.idx}`}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={sl.color}
                      strokeWidth={isActive ? 48 : 40}
                      strokeDasharray={`${animatedLen} ${circumference}`}
                      strokeDashoffset={-sl.offset}
                      transform={`rotate(-90 ${cx} ${cy})`}
                      opacity={hoveredIdx !== null && !isActive ? 0.52 : 1}
                      style={{
                        transition: 'stroke-width 180ms ease, opacity 180ms ease, filter 180ms ease',
                        filter: isActive ? `drop-shadow(0 0 10px ${sl.color}66)` : undefined,
                      }}
                      className="cursor-pointer"
                      onMouseEnter={() => {
                        setHoveredIdx(sl.idx);
                        setTooltip({
                          title: sl.label,
                          items: [
                            {
                              name: primary.name,
                              value: `${formatViNumber(sl.value, decimals)} ${primary.unit ?? ''} (${(sl.share * 100).toFixed(1)}%)`,
                              color: sl.color,
                            },
                          ],
                          xPercent: 50,
                          yPercent: 6,
                        });
                      }}
                    />
                  );
                })}
              </g>

              {/* Center Live Count-Up KPI */}
              <text
                x={cx}
                y={cy - 8}
                textAnchor="middle"
                className="fill-slate-500 text-[12px] font-semibold"
              >
                {activeSlice ? activeSlice.label : 'Tổng cộng'}
              </text>
              <text
                x={cx}
                y={cy + 20}
                textAnchor="middle"
                className="fill-[#061B3A] text-[24px] font-mono font-extrabold tabular-nums"
              >
                {activeSlice
                  ? `${(activeSlice.share * 100).toFixed(1)}%`
                  : formatViNumber(total * countUp, decimals > 1 ? 1 : decimals)}
              </text>
              <text
                x={cx}
                y={cy + 40}
                textAnchor="middle"
                className="fill-slate-500 text-[11px] font-mono tabular-nums"
              >
                {activeSlice
                  ? `${formatViNumber(activeSlice.value, decimals)} ${primary.unit ?? config.yAxisUnit}`
                  : config.yAxisUnit}
              </text>
            </svg>
          </div>

          {/* Interactive Donut Legend List */}
          <div className="md:col-span-5 space-y-2">
            {slices.map((sl) => {
              const isActive = hoveredIdx === sl.idx;
              return (
                <button
                  key={`${sl.label}-${sl.idx}`}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(sl.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`w-full text-left px-3 py-2 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                    isActive
                      ? 'border-[#0066B3] bg-[#0066B3]/5 shadow-xs'
                      : 'border-slate-200/80 bg-slate-50/60 hover:bg-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 truncate">
                    <span
                      className="w-3 h-3 rounded-[3px] shrink-0"
                      style={{ backgroundColor: sl.color }}
                    />
                    <span className="truncate">{sl.label}</span>
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#061B3A] shrink-0">
                    {formatViNumber(sl.value * countUp, decimals)} ({(sl.share * 100).toFixed(1)}%)
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {config.footnote && (
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">{config.footnote}</p>
        )}
        {tooltip && <ChartTooltip tooltip={tooltip} />}
      </div>
    );
  }

  /* ---------------- HORIZONTAL BAR ---------------- */
  if (config.kind === 'horizontal-bar') {
    const series = config.series[0];
    if (!series) return null;
    const scale = computeChartScale(series.values, true);
    const padL = 260;
    const padR = 76;
    const padT = 22;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const range = scale.max - scale.min || 1;
    const zeroX = padL + ((0 - scale.min) / range) * plotW;
    const rowStep = plotH / Math.max(1, config.labels.length);
    const barH = Math.min(28, rowStep * 0.58);

    return (
      <div className="relative w-full">
        {editControlsBar}
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-sm font-semibold text-slate-700">{series.name}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Đơn vị: {config.yAxisUnit}
            </span>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Chạy lại hiệu ứng biểu đồ"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-[#0066B3] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Chạy lại</span>
            </button>
          </div>
        </div>

        <svg
          key={dataKey}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
          role="img"
          aria-label={series.name}
          onMouseLeave={() => {
            setTooltip(null);
            setHoveredIdx(null);
          }}
        >
          {scale.ticks.map((tick) => {
            const x = padL + ((tick - scale.min) / range) * plotW;
            const isZero = Math.abs(tick) < 1e-6;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + plotH}
                  stroke={isZero ? '#64748B' : '#E2E8F0'}
                  strokeWidth={isZero ? 1.5 : 1}
                  strokeDasharray={isZero ? undefined : '4 4'}
                />
                <text
                  x={x}
                  y={padT + plotH + 20}
                  textAnchor="middle"
                  className="fill-slate-500 text-[12px] font-mono tabular-nums"
                >
                  {formatViNumber(tick, 0)}
                </text>
              </g>
            );
          })}

          {config.labels.map((label, idx) => {
            const val = series.values[idx] ?? 0;
            const animVal = val * countUp;
            const yCenter = padT + rowStep * idx + rowStep / 2;
            const valX = padL + ((val - scale.min) / range) * plotW;
            const rectX = Math.min(zeroX, valX);
            const rectW = Math.max(4, Math.abs(valX - zeroX));
            const fill = val >= 0 ? '#0DB14B' : val <= -900 ? '#F37021' : '#0066B3';
            const isActive = hoveredIdx === idx;

            return (
              <g
                key={`${label}-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setTooltip({
                    title: label,
                    items: [
                      {
                        name: series.name,
                        value: `${val > 0 ? '+' : ''}${formatViNumber(val, decimals)} ${series.unit ?? ''}`,
                        color: fill,
                      },
                    ],
                    xPercent: Math.min(82, Math.max(20, (valX / width) * 100)),
                    yPercent: Math.max(12, (yCenter / height) * 100 - 10),
                  });
                }}
              >
                <rect
                  x={padL}
                  y={padT + rowStep * idx + 2}
                  width={plotW}
                  height={Math.max(1, rowStep - 4)}
                  rx={6}
                  fill={isActive ? '#0066B3' : 'transparent'}
                  fillOpacity={isActive ? 0.06 : 0}
                />

                <text
                  x={padL - 12}
                  y={yCenter + 4}
                  textAnchor="end"
                  className={`text-[13px] transition-colors ${
                    isActive ? 'fill-[#061B3A] font-bold' : 'fill-slate-700 font-medium'
                  }`}
                >
                  {label}
                </text>
                <rect
                  x={rectX}
                  y={yCenter - barH / 2}
                  width={rectW}
                  height={barH}
                  rx={5}
                  fill={fill}
                  fillOpacity={hoveredIdx !== null && !isActive ? 0.5 : 1}
                  className="chart-bar-x transition-all duration-150"
                  style={{
                    transformOrigin: val >= 0 ? 'left center' : 'right center',
                    animationDelay: `${idx * 75}ms`,
                    filter: isActive ? `drop-shadow(0 0 8px ${fill}77)` : undefined,
                  }}
                />
                <text
                  x={val >= 0 ? rectX + rectW + 8 : rectX - 8}
                  y={yCenter + 4}
                  textAnchor={val >= 0 ? 'start' : 'end'}
                  className="fill-slate-900 text-[13px] font-mono font-semibold tabular-nums"
                >
                  {val > 0 ? `+${formatViNumber(animVal, decimals)}` : formatViNumber(animVal, decimals)}
                </text>
              </g>
            );
          })}
        </svg>
        {config.footnote && (
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">{config.footnote}</p>
        )}
        {tooltip && <ChartTooltip tooltip={tooltip} />}
      </div>
    );
  }

  /* ---------------- VERTICAL COORDINATE CHARTS: grouped-bar, stacked-bar, line, waterfall ---------------- */
  const padL = 62;
  const padR = 24;
  const padT = 28;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  let scaleValues: number[] = [];
  if (config.kind === 'stacked-bar') {
    scaleValues = config.labels.map((_, idx) =>
      visibleSeries.reduce((sum, { series }) => sum + Math.max(0, series.values[idx] ?? 0), 0)
    );
  } else if (config.kind === 'waterfall') {
    const vals = config.series[0]?.values ?? [];
    let running = vals[0] ?? 0;
    scaleValues.push(0, running);
    for (let i = 1; i < vals.length - 1; i++) {
      running += vals[i] ?? 0;
      scaleValues.push(running);
    }
    scaleValues.push(vals[vals.length - 1] ?? 0);
  } else {
    scaleValues = visibleSeries.flatMap(({ series }) => series.values);
  }

  const includeZero =
    config.kind !== 'line' || (scaleValues.length > 0 && Math.min(...scaleValues) < 25);
  const scale = computeChartScale(scaleValues, includeZero);
  const range = scale.max - scale.min || 1;
  const toY = (v: number) => padT + ((scale.max - v) / range) * plotH;
  const zeroY = toY(Math.max(scale.min, Math.min(scale.max, 0)));
  const slotW = plotW / Math.max(1, config.labels.length);

  return (
    <div className="relative w-full">
      {editControlsBar}

      {/* Interactive Legend & Replay Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          {config.kind !== 'waterfall' ? (
            config.series.map((s, idx) => {
              const isHidden = Boolean(hiddenSeries[idx]);
              const isToggleable = config.series.length > 1;
              return (
                <button
                  key={`${s.name}-${idx}`}
                  type="button"
                  disabled={!isToggleable}
                  onClick={() => isToggleable && toggleSeries(idx)}
                  aria-pressed={!isHidden}
                  title={isToggleable ? 'Nhấp để bật/tắt chuỗi dữ liệu' : undefined}
                  className={`inline-flex items-center gap-2 px-2 py-1 rounded-md text-sm font-medium transition-all ${
                    isToggleable ? 'cursor-pointer hover:bg-slate-100' : 'cursor-default'
                  } ${isHidden ? 'opacity-40 line-through text-slate-400' : 'text-slate-700'}`}
                >
                  <span
                    className="inline-block w-3 h-3 rounded-[3px] shrink-0"
                    style={{ backgroundColor: s.color }}
                  />
                  <span>{s.name}</span>
                </button>
              );
            })
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 text-sm text-slate-700 font-medium">
                <span className="inline-block w-3 h-3 rounded-[3px] bg-[#0066B3]" />
                <span>Tổng LNTT</span>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-slate-700 font-medium">
                <span className="inline-block w-3 h-3 rounded-[3px] bg-[#0DB14B]" />
                <span>Tăng LNTT</span>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-slate-700 font-medium">
                <span className="inline-block w-3 h-3 rounded-[3px] bg-[#F37021]" />
                <span>Giảm LNTT</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            Đơn vị: {config.yAxisUnit}
          </span>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            aria-label="Chạy lại hiệu ứng biểu đồ"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-[#0066B3] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Chạy lại</span>
          </button>
        </div>
      </div>

      <svg
        key={dataKey}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none"
        role="img"
        aria-label={`Biểu đồ ${config.yAxisUnit}`}
        onMouseLeave={() => {
          setTooltip(null);
          setHoveredIdx(null);
        }}
      >
        <defs>
          {visibleSeries.map(({ series, originalIdx }) => (
            <linearGradient
              key={`grad-${originalIdx}`}
              id={`line-area-${replayKey}-${originalIdx}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={series.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={series.color} stopOpacity="0.01" />
            </linearGradient>
          ))}
        </defs>

        {/* Horizontal gridlines & Y ticks */}
        {scale.ticks.map((tick) => {
          const y = toY(tick);
          const isZero = Math.abs(tick) < 1e-6;
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke={isZero ? '#94A3B8' : '#E2E8F0'}
                strokeWidth={isZero ? 1.5 : 1}
                strokeDasharray={isZero ? undefined : '4 4'}
              />
              <text
                x={padL - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[12px] font-mono tabular-nums"
              >
                {formatViNumber(tick, scale.max < 5 ? 1 : 0)}
              </text>
            </g>
          );
        })}

        {/* Active vertical hover band */}
        {hoveredIdx !== null && (
          <rect
            x={padL + slotW * hoveredIdx + 4}
            y={padT}
            width={Math.max(8, slotW - 8)}
            height={plotH}
            rx={8}
            fill="#0066B3"
            fillOpacity={0.055}
            className="pointer-events-none"
          />
        )}

        {/* X Axis labels */}
        {config.labels.map((label, idx) => {
          const cx = padL + slotW * idx + slotW / 2;
          const isActive = hoveredIdx === idx;
          return (
            <text
              key={`${label}-${idx}`}
              x={cx}
              y={padT + plotH + 26}
              textAnchor="middle"
              className={`text-[13px] transition-colors ${
                isActive ? 'fill-[#0066B3] font-extrabold' : 'fill-slate-700 font-semibold'
              }`}
            >
              {label}
            </text>
          );
        })}

        {/* GROUPED BAR */}
        {config.kind === 'grouped-bar' &&
          config.labels.map((label, idx) => {
            const count = visibleSeries.length;
            const groupW = Math.min(slotW * 0.72, count * 38);
            const barGap = 5;
            const barW = (groupW - barGap * (count - 1)) / Math.max(1, count);
            const startX = padL + slotW * idx + (slotW - groupW) / 2;
            const isColActive = hoveredIdx === idx;

            return (
              <g
                key={`${label}-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setTooltip({
                    title: label,
                    items: visibleSeries.map(({ series }) => ({
                      name: series.name,
                      value: `${formatViNumber(series.values[idx] ?? 0, decimals)} ${series.unit ?? ''}`,
                      color: series.color,
                    })),
                    xPercent: Math.min(82, Math.max(18, ((startX + groupW / 2) / width) * 100)),
                    yPercent: 12,
                  });
                }}
              >
                <rect
                  x={padL + slotW * idx}
                  y={padT}
                  width={slotW}
                  height={plotH}
                  fill="transparent"
                />
                {visibleSeries.map(({ series }, sIdx) => {
                  const val = series.values[idx] ?? 0;
                  const animVal = val * countUp;
                  const x = startX + sIdx * (barW + barGap);
                  const valY = toY(val);
                  const rectY = Math.min(zeroY, valY);
                  const rectH = Math.max(2, Math.abs(valY - zeroY));
                  const delayMs = idx * 65 + sIdx * 45;
                  return (
                    <g key={`${series.name}-${sIdx}`}>
                      <rect
                        x={x}
                        y={rectY}
                        width={barW}
                        height={rectH}
                        rx={4}
                        fill={series.color}
                        fillOpacity={hoveredIdx !== null && !isColActive ? 0.5 : 1}
                        className="chart-bar-y transition-all duration-150"
                        style={{
                          transformOrigin: val >= 0 ? 'center bottom' : 'center top',
                          animationDelay: `${delayMs}ms`,
                          filter: isColActive ? `drop-shadow(0 0 8px ${series.color}70)` : undefined,
                        }}
                      />
                      <text
                        x={x + barW / 2}
                        y={val >= 0 ? rectY - 6 : rectY + rectH + 14}
                        textAnchor="middle"
                        className={`text-[11px] font-mono tabular-nums ${
                          isColActive ? 'fill-[#061B3A] font-extrabold' : 'fill-slate-700 font-semibold'
                        }`}
                      >
                        {formatViNumber(animVal, decimals > 1 ? 1 : decimals)}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

        {/* STACKED BAR */}
        {config.kind === 'stacked-bar' &&
          config.labels.map((label, idx) => {
            const barW = Math.min(72, slotW * 0.54);
            const x = padL + slotW * idx + (slotW - barW) / 2;
            const isColActive = hoveredIdx === idx;
            let acc = 0;

            return (
              <g
                key={`${label}-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setTooltip({
                    title: `Năm ${label}`,
                    items: visibleSeries.map(({ series }) => ({
                      name: series.name,
                      value: `${formatViNumber(series.values[idx] ?? 0, decimals)}${series.unit ?? ''}`,
                      color: series.color,
                    })),
                    xPercent: Math.min(82, Math.max(18, ((x + barW / 2) / width) * 100)),
                    yPercent: 14,
                  });
                }}
              >
                <rect
                  x={padL + slotW * idx}
                  y={padT}
                  width={slotW}
                  height={plotH}
                  fill="transparent"
                />
                {visibleSeries.map(({ series }, sIdx) => {
                  const val = series.values[idx] ?? 0;
                  const yBottom = toY(acc);
                  acc += val;
                  const yTop = toY(acc);
                  const h = Math.max(1, yBottom - yTop);
                  const delayMs = idx * 70 + sIdx * 55;
                  return (
                    <g key={`${series.name}-${sIdx}`}>
                      <rect
                        x={x}
                        y={yTop}
                        width={barW}
                        height={h}
                        fill={series.color}
                        fillOpacity={hoveredIdx !== null && !isColActive ? 0.55 : 1}
                        stroke="#FFFFFF"
                        strokeWidth={1.5}
                        className="chart-bar-y transition-all duration-150"
                        style={{
                          transformOrigin: 'center bottom',
                          animationDelay: `${delayMs}ms`,
                          filter: isColActive ? `drop-shadow(0 0 6px ${series.color}66)` : undefined,
                        }}
                      />
                      {h >= 20 && (
                        <text
                          x={x + barW / 2}
                          y={yTop + h / 2 + 4}
                          textAnchor="middle"
                          className="fill-white text-[11px] font-mono font-semibold tabular-nums"
                        >
                          {formatViNumber(val * countUp, 1)}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}

        {/* LINE CHART */}
        {config.kind === 'line' && (
          <>
            {visibleSeries.map(({ series, originalIdx }, sOrder) => {
              const coords = series.values.map((v, idx) => ({
                x: padL + slotW * idx + slotW / 2,
                y: toY(v),
                v,
              }));
              if (coords.length === 0) return null;

              const linePath = coords
                .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
                .join(' ');
              const baselineY = padT + plotH;
              const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${baselineY} L ${coords[0].x} ${baselineY} Z`;

              return (
                <g key={`${series.name}-${originalIdx}`}>
                  {sOrder < 2 && coords.length > 1 && (
                    <path
                      d={areaPath}
                      fill={`url(#line-area-${replayKey}-${originalIdx})`}
                      className="chart-area-fade pointer-events-none"
                    />
                  )}

                  <path
                    d={linePath}
                    fill="none"
                    stroke={series.color}
                    strokeWidth={3.2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    pathLength={1000}
                    className="chart-line-draw"
                    style={{ animationDelay: `${sOrder * 120}ms` }}
                  />

                  {coords.map((pt, idx) => {
                    const isPointActive = hoveredIdx === idx;
                    return (
                      <g key={`${series.name}-${idx}`}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isPointActive ? 7.5 : 5}
                          fill={isPointActive ? series.color : '#FFFFFF'}
                          stroke={isPointActive ? '#FFFFFF' : series.color}
                          strokeWidth={isPointActive ? 2.5 : 3}
                          className="chart-dot-pop transition-all duration-150"
                          style={{
                            animationDelay: `${sOrder * 120 + idx * 80 + 180}ms`,
                            filter: isPointActive ? `drop-shadow(0 0 8px ${series.color}88)` : undefined,
                          }}
                        />
                        {(idx === 0 || idx === coords.length - 1 || idx === 1 || isPointActive) && (
                          <text
                            x={pt.x}
                            y={pt.y - 12}
                            textAnchor="middle"
                            className={`text-[11px] font-mono tabular-nums ${
                              isPointActive
                                ? 'fill-[#061B3A] font-extrabold'
                                : 'fill-slate-800 font-semibold'
                            }`}
                          >
                            {formatViNumber(pt.v * countUp, decimals > 1 ? 2 : decimals)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {config.labels.map((label, idx) => {
              const cx = padL + slotW * idx + slotW / 2;
              return (
                <rect
                  key={`hit-${label}-${idx}`}
                  x={padL + slotW * idx}
                  y={padT}
                  width={slotW}
                  height={plotH}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    setTooltip({
                      title: `Năm ${label}`,
                      items: visibleSeries.map(({ series }) => ({
                        name: series.name,
                        value: `${formatViNumber(series.values[idx] ?? 0, decimals)} ${series.unit ?? ''}`,
                        color: series.color,
                      })),
                      xPercent: Math.min(82, Math.max(18, (cx / width) * 100)),
                      yPercent: 12,
                    });
                  }}
                />
              );
            })}
          </>
        )}

        {/* WATERFALL CHART */}
        {config.kind === 'waterfall' &&
          (() => {
            const vals = config.series[0]?.values ?? [];
            const unit = config.series[0]?.unit ?? '';
            const barW = Math.min(68, slotW * 0.56);
            let running = 0;

            const bars = config.labels.map((label, idx) => {
              const val = vals[idx] ?? 0;
              const isEndpoint = idx === 0 || idx === vals.length - 1;
              let startVal = 0;
              let endVal = val;

              if (!isEndpoint) {
                startVal = running;
                endVal = running + val;
                running = endVal;
              } else if (idx === 0) {
                running = val;
              }

              const x = padL + slotW * idx + (slotW - barW) / 2;
              const yTop = toY(Math.max(startVal, endVal));
              const yBottom = toY(Math.min(startVal, endVal));
              const h = Math.max(4, yBottom - yTop);
              const fill = isEndpoint ? '#0066B3' : val >= 0 ? '#0DB14B' : '#F37021';
              const connectorY = toY(endVal);

              return { label, idx, val, isEndpoint, x, yTop, h, fill, connectorY };
            });

            return (
              <>
                {bars.map((b, idx) => {
                  const next = bars[idx + 1];
                  if (!next) return null;
                  return (
                    <line
                      key={`bridge-${idx}`}
                      x1={b.x + barW}
                      y1={b.connectorY}
                      x2={next.x}
                      y2={b.connectorY}
                      stroke="#94A3B8"
                      strokeWidth={1.25}
                      strokeDasharray="3 3"
                      className="chart-label-fade"
                      style={{ animationDelay: `${idx * 90 + 260}ms` }}
                    />
                  );
                })}

                {bars.map((b) => {
                  const isColActive = hoveredIdx === b.idx;
                  const animVal = b.val * countUp;
                  return (
                    <g
                      key={`${b.label}-${b.idx}`}
                      className="cursor-pointer"
                      onMouseEnter={() => {
                        setHoveredIdx(b.idx);
                        setTooltip({
                          title: b.label,
                          items: [
                            {
                              name: b.isEndpoint ? 'Giá trị LNTT' : 'Tác động LNTT',
                              value: `${!b.isEndpoint && b.val > 0 ? '+' : ''}${formatViNumber(b.val, decimals)} ${unit}`,
                              color: b.fill,
                            },
                          ],
                          xPercent: Math.min(82, Math.max(18, ((b.x + barW / 2) / width) * 100)),
                          yPercent: 14,
                        });
                      }}
                    >
                      <rect
                        x={padL + slotW * b.idx}
                        y={padT}
                        width={slotW}
                        height={plotH}
                        fill="transparent"
                      />
                      <rect
                        x={b.x}
                        y={b.yTop}
                        width={barW}
                        height={b.h}
                        rx={4}
                        fill={b.fill}
                        fillOpacity={hoveredIdx !== null && !isColActive ? 0.55 : 1}
                        className="chart-bar-y transition-all duration-150"
                        style={{
                          transformOrigin: b.val >= 0 || b.isEndpoint ? 'center bottom' : 'center top',
                          animationDelay: `${b.idx * 90}ms`,
                          filter: isColActive ? `drop-shadow(0 0 8px ${b.fill}70)` : undefined,
                        }}
                      />
                      <text
                        x={b.x + barW / 2}
                        y={b.yTop - 8}
                        textAnchor="middle"
                        className="fill-slate-900 text-[12px] font-mono font-bold tabular-nums"
                      >
                        {!b.isEndpoint && b.val > 0
                          ? `+${formatViNumber(animVal, 0)}`
                          : formatViNumber(animVal, 0)}
                      </text>
                    </g>
                  );
                })}
              </>
            );
          })()}
      </svg>

      {config.footnote && (
        <p className="mt-2 text-xs text-slate-500 leading-relaxed">{config.footnote}</p>
      )}
      {tooltip && <ChartTooltip tooltip={tooltip} />}
    </div>
  );
};

const ChartTooltip: React.FC<{ tooltip: TooltipState }> = ({ tooltip }) => (
  <div
    className="pointer-events-none absolute z-20 min-w-[200px] rounded-xl bg-[#061B3A] text-white px-3.5 py-2.5 shadow-xl border border-white/15 transition-all duration-150"
    style={{
      left: `${tooltip.xPercent}%`,
      top: `${tooltip.yPercent}%`,
      transform: 'translate(-50%, 0)',
    }}
  >
    <p className="text-xs font-semibold text-white/75 mb-1.5 border-b border-white/10 pb-1">
      {tooltip.title}
    </p>
    <div className="space-y-1">
      {tooltip.items.map((item) => (
        <div key={item.name} className="flex items-center justify-between gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 text-white/90">
            <span
              className="w-2.5 h-2.5 rounded-[2px] shrink-0"
              style={{ backgroundColor: item.color }}
            />
            {item.name}
          </span>
          <span className="font-mono font-semibold tabular-nums text-white">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);
