"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/profile";
import type { SkillGroup } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const reduced = usePrefersReducedMotion();

  return (
    <TiltCard max={6} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: index * 0.08, duration: 0.7 }}
        className="glass h-full rounded-2xl p-6"
      >
        <h3 className="font-display text-lg text-white">{group.title}</h3>
        <div className="mt-6 flex flex-wrap gap-2">
          {group.items.map((item, i) => (
            <motion.span
              key={item}
              animate={reduced ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3 + i * 0.25, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-zinc-300 transition hover:border-blue-400/60 hover:text-white"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </TiltCard>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-32">
      <SectionHeading eyebrow="02 — Technical Skills" title="The stack behind production systems." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <SkillCard key={group.id} group={group} index={i} />
        ))}
      </div>
    </section>
  );
}
