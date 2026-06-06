const COMPANIES = ["Acme Corp", "Globex", "Initech", "Hooli", "Piedmont"];

export function SocialProof() {
  return (
    <section className="border-y border-zinc-800/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-8 sm:px-6 lg:px-8">
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-600">
          Trusted by teams at
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {COMPANIES.map((name) => (
            <span
              key={name}
              className="text-xs font-medium tracking-[0.05em] text-zinc-600"
              style={{ fontFamily: "var(--font-geist-mono)" }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
