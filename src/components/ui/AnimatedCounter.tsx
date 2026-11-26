import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  /** Target string such as "۲۰+ سال", "81+", "۹ دوره پیاپی", "۳۳۰+ متخصص" */
  value: string;
  durationMs?: number;
  className?: string;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function normalizeToAscii(str: string): string {
  return str
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function toPersianDigits(numStr: string): string {
  return numStr.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  durationMs = 1400,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const parsed = useMemo(() => {
    const hasPersianDigits = /[۰-۹٠-٩]/.test(value);
    const ascii = normalizeToAscii(value);
    const match = ascii.match(/(\d[\d,]*)/);

    if (!match || match.index === undefined) {
      return null;
    }

    const rawNum = match[1].replace(/,/g, '');
    const targetNumber = parseInt(rawNum, 10);
    if (!Number.isFinite(targetNumber)) {
      return null;
    }

    const startIdx = match.index;
    const endIdx = startIdx + match[0].length;
    const prefixAscii = ascii.slice(0, startIdx);
    const suffixAscii = ascii.slice(endIdx);

    return {
      targetNumber,
      hasPersianDigits,
      prefix: value.slice(0, startIdx) || prefixAscii,
      suffix: value.slice(endIdx) || suffixAscii,
      usesComma: match[0].includes(','),
    };
  }, [value]);

  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (!parsed) {
      setDisplayValue(value);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    if (!isInView) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const formatNumber = (n: number) => {
      const base = parsed.usesComma ? n.toLocaleString('en-US') : String(n);
      const formattedDigits = parsed.hasPersianDigits ? toPersianDigits(base) : base;
      return `${parsed.prefix}${formattedDigits}${parsed.suffix}`;
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentNum = Math.round(eased * parsed.targetNumber);

      setDisplayValue(formatNumber(currentNum));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, parsed, durationMs, value]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {displayValue}
    </span>
  );
};
