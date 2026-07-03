import { useState } from "react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "News", href: "#news" },
  { label: "Podcast", href: "#podcast" },
  { label: "Videos", href: "#videos" },
  { label: "Games", href: "#games" },
  { label: "Music", href: "#music" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Nav({ name }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#050508]/90 border-b border-[#00f0ff]/20 relative">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] font-bold text-sm tracking-[0.15em] uppercase text-white"
        >
          <span className="text-[#00f0ff]">[</span> {name} <span className="text-[#00f0ff]">]</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-[#00f0ff] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-white/80 hover:text-[#00f0ff] p-2"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden px-6 pb-4 flex flex-col gap-1 border-t border-white/10">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-[#00f0ff]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
