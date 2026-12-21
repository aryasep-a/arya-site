import { animate } from "motion";
import {
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { formatMetric } from "../../lib/format";

interface Props {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export default function MetricCounter({ value, suffix, decimals = 0, label }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const count = useMotionValue(value);
  const formatted = useTransform(count, (latest) => formatMetric(latest, suffix, decimals));
  const finalValue = formatMetric(value, suffix, decimals);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    count.set(0);
    const controls = animate(count, value, { duration: 0.9, ease: "easeOut" });
    return () => controls.stop();
  }, [count, inView, reducedMotion, value]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        ref={ref}
        aria-label={`${label}: ${finalValue}`}
        data-final-value={finalValue}
        data-metric-hydrated={hydrated ? "true" : undefined}
      >
        {formatted}
      </motion.span>
    </MotionConfig>
  );
}
