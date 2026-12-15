"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroOrbit() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="hero-orbit-wrap" data-hero-orbit role="img" aria-label="Abstract three-dimensional model diagram">
      <motion.div
        className="orbit-scene"
        data-3d-object
        animate={reduceMotion ? undefined : { rotateY: [-9, 9, -9], rotateX: [5, -5, 5] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="orbit-halo orbit-halo--one" />
        <div className="orbit-halo orbit-halo--two" />
        <div className="orbit-core"><span>K</span></div>
        <div className="orbit-node orbit-node--one" />
        <div className="orbit-node orbit-node--two" />
        <div className="orbit-node orbit-node--three" />
      </motion.div>
      <div className="orbit-caption"><span>KA WI / 100M EXPERIMENT</span><span>FROM-SCRATCH MODEL</span></div>
    </div>
  );
}
