import { Check, Copy } from "@phosphor-icons/react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";

interface Props {
  value: string;
  label: string;
  successLabel?: string;
  className?: string;
}
export default function CopyEmail({
  value,
  label,
  successLabel = "Tersalin",
  className = "copy-inline",
}: Props) {
  const [copied, setCopied] = useState(false),
    [failed, setFailed] = useState(false),
    [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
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
  const message = failed ? "Gagal" : copied ? successLabel : label;
  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        className={className}
        type="button"
        data-hydrated={hydrated ? "true" : undefined}
        onClick={copyValue}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={message}
            className="copy-label"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
          >
            {copied ? <Check size={14} weight="bold" /> : <Copy size={13} weight="bold" />}
            {message}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </MotionConfig>
  );
}
