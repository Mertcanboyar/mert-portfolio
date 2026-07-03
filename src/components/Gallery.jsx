export default function Gallery({ items }) {
  if (!items?.length) return null;

  return (
    <section className="border-b border-white/5 bg-[#08080c] py-10 md:py-14">
      <p className="mx-auto max-w-6xl px-6 font-[family-name:var(--font-voice)] italic text-lg text-white/40">
        A walk through the collection
      </p>

      <div className="mt-6 flex gap-5 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-none">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="card-hover clip-corner-sm group relative shrink-0 w-56 md:w-64 snap-start border border-white/10 overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="font-[family-name:var(--font-voice)] italic text-xs text-white/50">{item.label}</p>
              <p className="font-[family-name:var(--font-display)] font-bold text-xs text-white uppercase tracking-tight truncate">
                {item.title}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
