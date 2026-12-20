import { ArrowDown, ArrowUpRight } from "lucide-react";
import { stagger } from "motion";
import { motion, MotionConfig, type Variants } from "motion/react";
import type { Locale } from "../../lib/format";
import CopyEmail from "./CopyEmail";

interface Props { locale: Locale; }

const container: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.06) } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroReveal({ locale }: Props) {
  const english = locale === "en";
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="hero-copy" variants={container} initial="hidden" animate="visible">
        <motion.p className="eyebrow" variants={item}>
          <span className="live-dot" aria-hidden="true" />
          Independent Software Developer
        </motion.p>
        <motion.h1 className="hero-title" variants={item} id="hero-title">
          {english ? (
            <>I build Indonesian language models and <em>web systems</em> you can test.</>
          ) : (
            <>Saya membangun model bahasa Indonesia dan <em>sistem web</em> yang bisa diuji.</>
          )}
        </motion.h1>
        <motion.p className="hero-deck" variants={item}>
          {english
            ? "From Kawi model experiments and corpus pipelines to a live demo and the engineering behind this portfolio. Every project shows its real status and limits."
            : "Dari eksperimen model Kawi dan pipeline korpus sampai demo live dan engineering di balik website ini. Setiap proyek menampilkan status dan batasannya secara jujur."}
        </motion.p>
        <motion.div className="hero-actions" variants={item}>
          <a className="button button-primary" href="/kawi-demo">
            {english ? "Try the live Kawi demo" : "Coba Live Demo Kawi"}
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={english ? "/en#work" : "/#work"}>
            {english ? "Explore selected work" : "Lihat karya pilihan"}
            <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <CopyEmail
            value="aryasep.anggara@gmail.com"
            label={english ? "Copy email" : "Salin Email"}
            successLabel={english ? "Copied ✓" : "Tersalin ✓"}
            className="button button-secondary"
          />
        </motion.div>
        <motion.div className="hero-proof" variants={item}>
          <span>PyTorch · Python</span>
          <span>Corpus pipeline</span>
          <span>Astro · React</span>
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}