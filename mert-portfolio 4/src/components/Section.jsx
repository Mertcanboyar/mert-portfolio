const ACCENTS = {
  pink: {
    text: "text-[#ff2e97]",
    border: "hover:border-[#ff2e97]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#ff2e97]",
    tag: "bg-[#ff2e97]/10 text-[#ff2e97] border-[#ff2e97]/30",
  },
  yellow: {
    text: "text-[#ffb800]",
    border: "hover:border-[#ffb800]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#ffb800]",
    tag: "bg-[#ffb800]/10 text-[#ffb800] border-[#ffb800]/30",
  },
  blue: {
    text: "text-[#00f0ff]",
    border: "hover:border-[#00f0ff]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#00f0ff]",
    tag: "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30",
  },
  green: {
    text: "text-[#baff29]",
    border: "hover:border-[#baff29]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#baff29]",
    tag: "bg-[#baff29]/10 text-[#baff29] border-[#baff29]/30",
  },
  orange: {
    text: "text-[#ff8a3d]",
    border: "hover:border-[#ff8a3d]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#ff8a3d]",
    tag: "bg-[#ff8a3d]/10 text-[#ff8a3d] border-[#ff8a3d]/30",
  },
  purple: {
    text: "text-[#b026ff]",
    border: "hover:border-[#b026ff]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#b026ff]",
    tag: "bg-[#b026ff]/10 text-[#b026ff] border-[#b026ff]/30",
  },
  red: {
    text: "text-[#ff3b3b]",
    border: "hover:border-[#ff3b3b]/60",
    glow: "group-hover:shadow-[0_0_32px_-8px_#ff3b3b]",
    tag: "bg-[#ff3b3b]/10 text-[#ff3b3b] border-[#ff3b3b]/30",
  },
};

export default function Section({ id, eyebrow, title, accent = "pink", items }) {
  const colors = ACCENTS[accent] ?? ACCENTS.pink;

  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-16 md:py-20 bg-spotlight">
      <p className={`font-[family-name:var(--font-voice)] italic text-lg ${colors.text}`}>
        {eyebrow}
      </p>
      <h2 className="mt-1 font-[family-name:var(--font-display)] font-black text-3xl md:text-4xl text-white uppercase tracking-tight">
        {title}
      </h2>

      {items.length === 0 ? (
        <p className="mt-8 text-white/40 italic font-[family-name:var(--font-voice)] text-lg">
          Nothing on display yet — check back soon.
        </p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.title}
              href={item.href ?? "#"}
              target={item.href && item.href !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              className={`card-hover clip-corner group block border border-white/10 bg-white/[0.03] overflow-hidden ${colors.border} ${colors.glow}`}
            >
              {item.image && (
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-display)] font-bold text-base text-white uppercase tracking-tight">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className={`mt-1 font-[family-name:var(--font-voice)] italic text-sm ${colors.text}`}>
                    {item.subtitle}
                  </p>
                )}
                {item.date && (
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-white/30">{item.date}</p>
                )}
                <p className="mt-3 text-sm text-white/60 leading-relaxed">
                  {item.description}
                </p>
                {item.tags?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${colors.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
