export default function Footer({ name }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-white/30">
        <p>© {year} {name} — all rights reserved</p>
        <a href="#top" className="hover:text-[#00f0ff] transition-colors">
          [ back to top ]
        </a>
      </div>
    </footer>
  );
}
