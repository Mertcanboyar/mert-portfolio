export default function Contact({ email, socials }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-grid border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 text-center">
        <div className="mx-auto max-w-2xl clip-corner border border-[#00f0ff]/30 bg-white/[0.03] p-10 md:p-14">
          <p className="font-[family-name:var(--font-voice)] italic text-lg text-[#ff2e97]">Visitor's book</p>
          <h2 className="mt-1 font-[family-name:var(--font-display)] font-black text-3xl md:text-4xl text-white uppercase tracking-tight">
            Get in touch
          </h2>
          <p className="mt-3 text-white/50">
            Have a project, collab idea, or just want to say hi?
          </p>

          {email && (
            <a
              href={`mailto:${email}`}
              className="mt-8 inline-block clip-corner-sm bg-[#00f0ff] text-[#050508] px-8 py-3 font-[family-name:var(--font-display)] font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              {email}
            </a>
          )}

          {socials?.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-white/40 hover:text-[#00f0ff] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
