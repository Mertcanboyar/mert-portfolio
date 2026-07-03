export default function Hero({ name, tagline, bio, socials, photo }) {
  return (
    <section id="top" className="relative overflow-hidden bg-grid border-b border-white/5">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-10 md:gap-14">
          <div className="flex-1 text-center md:text-left">
            <p className="font-[family-name:var(--font-voice)] italic text-lg text-white/40">
              A living exhibition of
            </p>

            <h1 className="mt-3 font-[family-name:var(--font-display)] font-black text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight uppercase">
              <span className="text-glitch text-white">{name}</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg md:text-xl text-white/85 font-semibold mx-auto md:mx-0">
              {tagline}
            </p>

            <p className="mt-4 max-w-xl text-white/50 mx-auto md:mx-0">{bio}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="clip-corner-sm bg-[#00f0ff] text-[#050508] px-7 py-3 font-[family-name:var(--font-display)] font-bold text-sm uppercase tracking-wider hover:bg-white transition-colors"
              >
                View the work
              </a>
              <a
                href="#contact"
                className="clip-corner-sm border border-white/30 px-7 py-3 font-[family-name:var(--font-display)] font-bold text-sm uppercase tracking-wider text-white hover:border-[#ff2e97] hover:text-[#ff2e97] transition-colors"
              >
                Say hello
              </a>
            </div>

            {socials?.length > 0 && (
              <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-white/40 hover:text-[#00f0ff] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {photo && (
            <div className="relative shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-br from-[#00f0ff] via-[#ff2e97] to-[#baff29] clip-corner opacity-80" />
              <img
                src={photo}
                alt={name}
                className="relative clip-corner w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 object-cover"
              />
              <p className="mt-3 text-center font-[family-name:var(--font-voice)] italic text-sm text-white/40">
                Self-portrait, {new Date().getFullYear()}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
