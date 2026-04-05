const logos = [
  "Google",
  "Microsoft",
  "Goldman Sachs",
  "McKinsey & Co.",
  "Apple",
  "JPMorgan",
  "Harvard Business",
  "World Economic Forum",
];

export default function LogoBar() {
  return (
    <section className="bg-white border-y border-slate-100 py-10" aria-label="Featured in and clients">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-center text-xs font-semibold tracking-widest uppercase text-slate-400 mb-8">
          Trusted by Leaders at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <span
              key={logo}
              className="font-display text-slate-300 font-semibold text-sm sm:text-base tracking-wide select-none"
              aria-label={logo}
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
