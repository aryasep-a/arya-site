import { animate } from "motion";
import {
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { formatMetric, type Locale } from "../../lib/format";

interface Props {
  value: number;
  suffix: string;
  locale: Locale;
  decimals?: number;
  label: string;
}

export default function MetricCounter({
  value,
  suffix,
  locale,
  decimals = 0,
  label,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const count = useMotionValue(value);
  const formatted = useTransform(count, (latest) => formatMetric(latest, suffix, locale, decimals));
  const finalValue = formatMetric(value, suffix, locale, decimals);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    count.set(0);
    const controls = animate(count, value, { duration: 0.9, ease: "easeOut" });
    return () => controls.stop();
  }, [count, inView, reducedMotion, value]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.span ref={ref} aria-label={label + ": " + finalValue} data-final-value={finalValue}>
        {formatted}
      </motion.span>
    </MotionConfig>
  );
}