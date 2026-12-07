interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <header className="mb-16 max-w-2xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-blue-400">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight md:text-5xl">{title}</h2>
    </header>
  );
}
