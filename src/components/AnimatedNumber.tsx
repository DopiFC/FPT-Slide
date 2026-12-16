import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { formatAnimatedStep, parseAnimatedValue } from '../utils/presentation';

export const ExportStaticContext = createContext<boolean>(false);

interface AnimatedNumberProps {
  value: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  durationMs = 680,
  delayMs = 0,
  className,
}) => {
  const isStaticExport = useContext(ExportStaticContext);
  const parsed = useMemo(() => parseAnimatedValue(value), [value]);
  const [display, setDisplay] = useState<string>(() =>
    isStaticExport || !parsed.canAnimate ? value : formatAnimatedStep(parsed, 0)
  );

  useEffect(() => {
    if (isStaticExport || !parsed.canAnimate) {
      setDisplay(value);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    let startTimestamp: number | null = null;
    setDisplay(formatAnimatedStep(parsed, 0));

    const timerId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTimestamp === null) {
          startTimestamp = now;
        }
        const elapsed = now - startTimestamp;
        const rawProgress = Math.min(1, elapsed / durationMs);
        // Cubic ease-out for lively but crisp executive cadence
        const eased = 1 - Math.pow(1 - rawProgress, 3);
        setDisplay(formatAnimatedStep(parsed, eased));
        if (rawProgress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isStaticExport, parsed, value, durationMs, delayMs]);

  return <span className={className}>{isStaticExport ? value : display}</span>;
};
