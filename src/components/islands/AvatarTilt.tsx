import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent } from "react";
import { useCallback, useState } from "react";

interface Props { src: string; alt: string; locale: "id" | "en"; }

export default function AvatarTilt({ src, alt, locale }: Props) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 220, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 220, damping: 20 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const [touchMode, setTouchMode] = useState(false);

  const resetTilt = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  function updateTilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") {
      setTouchMode(true);
      resetTilt();
      return;
    }
    if (touchMode) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="avatar-stage"
        data-avatar-tilt
        onPointerMove={updateTilt}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
      >
        <img className="avatar-image" src={src} alt={alt} width="192" height="192" />
        <div className="avatar-caption">
          <span>{locale === "en" ? "Arya · profile" : "Arya · profil"}</span>
          <span className="accent">01 / 01</span>
        </div>
      </motion.div>
    </MotionConfig>
  );
}