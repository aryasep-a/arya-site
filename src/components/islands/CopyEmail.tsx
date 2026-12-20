import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";

interface Props {
  value: string;
  label: string;
  successLabel?: string;
  className?: string;
}

export default function CopyEmail({
  value,
  label,
  successLabel = "Tersalin ✓",
  className = "copy-inline",
}: Props) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setFailed(true);
      window.setTimeout(() => setFailed(false), 1600);
    }
  }

  const message = failed ? "Copy unavailable" : copied ? successLabel : label;
  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        className={className}
        type="button"
        onClick={copyValue}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={message}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
          >
            {message}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </MotionConfig>
  );
}