"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  reduced?: boolean;
  className?: string;
}

export function Typewriter({ text, speed = 85, delay = 500, reduced = false, className = "" }: TypewriterProps) {
  const [count, setCount] = useState(reduced ? text.length : 0);

  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, speed);
    };
    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [text, speed, delay, reduced]);

  const done = count >= text.length;

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)] ${
          done ? "animate-pulse" : ""
        }`}
      />
    </span>
  );
}
