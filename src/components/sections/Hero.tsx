"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { Typewriter } from "@/components/ui/Typewriter";
import { Portrait } from "@/components/ui/Portrait";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const lineVariants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();

  return (
    <section ref={setRoot} id="top" className="relative flex min-h-svh items-center overflow-hidden" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {webgl === true && <HeroScene reduced={reduced} eventSource={root ?? undefined} />}
        {webgl === false && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.18),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.15),transparent_55%)]" />
        )}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 px-6 pb-24 pt-32 md:grid-cols-[1.3fr_1fr] md:items-center">
        <motion.div variants={containerVariants} initial="hidden" animate="show">
          <motion.p variants={lineVariants} className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
            {profile.title}
          </motion.p>

          <p className="font-display text-3xl tracking-tight text-white md:text-4xl">
            <Typewriter text={profile.name} reduced={reduced} />
          </p>

          <h1 id="hero-title" className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
            {profile.heroHeadline.map((line) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className="block" variants={lineVariants}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={lineVariants} className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
            {profile.heroSubtitle}
          </motion.p>

          <motion.div variants={lineVariants} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-blue-100"
            >
              Explore My Work
              <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-medium text-white transition hover:border-blue-400/60 hover:bg-white/5"
            >
              <Mail size={16} />
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.ul variants={lineVariants} className="mt-10 flex gap-6 text-sm text-zinc-400">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>


      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-500 transition hover:text-white"
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown size={20} />
        </motion.span>
      </a>
    </section>
  );
}
