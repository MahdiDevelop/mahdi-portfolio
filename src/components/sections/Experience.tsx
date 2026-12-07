"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: wrapRef.current, start: "top 60%", end: "bottom 80%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: -30,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-32">
      <SectionHeading eyebrow="04 — Experience & Education" title="Path and milestones." />

      <div ref={wrapRef} className="relative ml-2 border-l border-white/10 pl-10 md:ml-0">
        <div className="timeline-line absolute -left-px top-0 h-full w-px bg-gradient-to-b from-blue-500 to-violet-500" />
        {timeline.map((item) => (
          <div key={item.title} className="timeline-item relative mb-16 last:mb-0">
            <span className="absolute -left-[45px] top-2 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">{item.period}</p>
            <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
            <p className="mt-1 text-zinc-500">{item.organization}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
