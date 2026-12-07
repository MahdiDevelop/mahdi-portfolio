"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { projects } from "@/data/profile";
import type { Project } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function ProjectPreview({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
        <Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.3), transparent 50%)",
        }}
      />
      <div className="absolute inset-4 grid grid-cols-[1fr_2.5fr] gap-3 rounded-lg border border-white/10 bg-black/50 p-3 backdrop-blur">
        <div className="space-y-2">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="h-2 rounded bg-white/10" />
          ))}
        </div>
        <div className="space-y-3">
          <div className="h-8 rounded bg-white/10" />
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((n) => (
              <div key={n} className="h-14 rounded bg-blue-500/20" />
            ))}
          </div>
          <div className="h-16 rounded bg-violet-500/10" />
        </div>
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-xs text-zinc-500">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-zinc-950 p-8"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-5 top-5 text-zinc-400 transition hover:text-white"
        >
          <X size={20} />
        </button>

        <h3 id="project-modal-title" className="pr-10 font-display text-2xl">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-zinc-400">{project.description}</p>

        {project.features && (
          <>
            <h4 className="mt-8 font-mono text-xs uppercase tracking-widest text-blue-400">Features</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.features.map((f) => (
                <li key={f} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">
                  {f}
                </li>
              ))}
            </ul>
          </>
        )}

        <h4 className="mt-8 font-mono text-xs uppercase tracking-widest text-blue-400">Technologies</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
              {t}
            </li>
          ))}
        </ul>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-8 flex gap-4">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
                <Github size={16} /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
                <ArrowUpRight size={16} /> Live Demo
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const reduced = usePrefersReducedMotion();
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (reduced || !listRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: listRef.current, start: "top 75%" },
      });
    }, listRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-32">
      <SectionHeading eyebrow="03 — Featured Projects" title="Production systems in the real world." />

      <div ref={listRef} className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <TiltCard key={project.id} max={4} className={`project-card ${i === 0 ? "md:col-span-2" : ""}`}>
            <article className="glass group flex h-full flex-col rounded-3xl p-5 transition hover:border-blue-400/30">
              <ProjectPreview project={project} index={i} />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
                <h3 className="font-display text-2xl">{project.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-zinc-400">{project.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300">
                      {t}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="mt-8 inline-flex w-fit items-center gap-2 text-sm text-white transition hover:text-blue-300"
                >
                  View Details <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>

      <AnimatePresence>{active && <ProjectModal project={active} onClose={close} />}</AnimatePresence>
    </section>
  );
}
