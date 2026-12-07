"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

const ContactScene = dynamic(() => import("@/components/three/ContactScene"), { ssr: false });

export function Contact() {
  const [copied, setCopied] = useState(false);
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // mailto link still works if clipboard is unavailable
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="05 — Contact" title="Let's build something serious." />
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 font-display text-2xl text-white transition hover:text-blue-300 md:text-3xl"
          >
            <Mail size={26} />
            {profile.email}
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-blue-400/60"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy email"}
            </button>
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-violet-400/60"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative aspect-square w-full max-w-md justify-self-center" aria-hidden="true">
          {webgl === true && <ContactScene reduced={reduced} />}
        </div>
      </div>
    </section>
  );
}
