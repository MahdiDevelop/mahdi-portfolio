"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Portrait } from "@/components/ui/Portrait";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-32">
      <SectionHeading eyebrow="01 — About" title="Engineering scalable systems for real businesses." />

      <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Portrait className="mx-auto w-full max-w-sm lg:mx-0" />

        <div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xl leading-relaxed text-zinc-300"
          >
            {profile.summary}
          </motion.p>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {profile.highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
                whileHover={{ y: -4, borderColor: "rgba(96,165,250,0.4)" }}
                className="glass rounded-2xl p-5 text-sm leading-relaxed text-zinc-300"
              >
                {item}
              </motion.li>
            ))}
          </ul>

          <p className="mt-12 font-mono text-xs uppercase tracking-widest text-zinc-500">
            Languages — {profile.languages.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
