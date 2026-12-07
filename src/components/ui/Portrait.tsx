"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface PortraitProps {
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** Profile photo with 3D tilt, cursor-following glare, and a graceful fallback if the file is missing. */
export function Portrait({
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 80vw, 420px",
}: PortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = usePrefersReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 18 });
  const sy = useSpring(py, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          rotateX: reduced ? 0 : rotateX,
          rotateY: reduced ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-[0_0_80px_-20px_rgba(59,130,246,0.45)]"
      >
        {!failed ? (
          <Image
            src={profile.photo}
            alt={`${profile.name}, ${profile.title}`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-6xl text-zinc-600">MQ</div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/20 mix-blend-screen blur-3xl"
            style={{ left: glareX, top: glareY }}
          />
        )}

        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
          <div>
            <p className="font-display text-lg text-white">{profile.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-blue-300/80">{profile.location}</p>
          </div>
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
        </div>
      </motion.div>
    </div>
  );
}
