export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-center text-xs text-zinc-600">
      <p className="text-sm">© {new Date().getFullYear()} Mahdi Qurbani. Built with Next.js and Three.js.</p>
      <p className="mt-2">
        3D model “Damaged Helmet” by theblueturtle_, CC BY 4.0, via the Three.js examples CDN.
      </p>
    </footer>
  );
}
