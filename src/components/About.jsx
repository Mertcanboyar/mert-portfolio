import { useState } from "react";

export default function About({ name, tldr, paragraphs, photo, gallery }) {
  const [expanded, setExpanded] = useState(false);
  const visibleParagraphs = expanded ? paragraphs : paragraphs?.slice(0, 1);
  const hasMore = paragraphs?.length > 1;

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <p className="font-[family-name:var(--font-voice)] italic text-lg text-[#ffb800]">Artist statement</p>
      <h2 className="mt-1 font-[family-name:var(--font-display)] font-black text-3xl md:text-4xl text-white uppercase tracking-tight">
        About {name?.split(" ")[0]}
      </h2>

      <div className="mt-8 flex flex-col md:flex-row gap-10 items-start">
        {photo && (
          <div className="relative shrink-0 w-full md:w-72">
            <div className="absolute -inset-1 bg-gradient-to-br from-[#ffb800] via-[#ff2e97] to-[#00f0ff] clip-corner opacity-70" />
            <img
              src={photo}
              alt={name}
              className="relative clip-corner w-full object-cover"
            />
          </div>
        )}

        <div className="flex-1">
          {tldr && (
            <p className="font-[family-name:var(--font-voice)] italic text-white text-xl md:text-2xl leading-relaxed border-l-2 border-[#ffb800] pl-5">
              "{tldr}"
            </p>
          )}

          <div className="mt-6 space-y-4">
            {visibleParagraphs?.map((p) => (
              <p key={p.slice(0, 24)} className="text-white/65 leading-relaxed text-base md:text-lg">
                {p}
              </p>
            ))}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-4 font-[family-name:var(--font-voice)] italic text-base text-[#ffb800] hover:text-white transition-colors"
            >
              {expanded ? "Show less" : "Continue reading"}
            </button>
          )}

          {gallery?.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4">
              {gallery.map((item) => (
                <img
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="clip-corner-sm w-full aspect-video object-cover border border-white/10"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
