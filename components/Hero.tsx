export default function Hero() {
  return (
    <section
      className="relative min-h-dvh flex flex-col justify-center hero-bg overflow-hidden"
      aria-label="Hero"
    >
      {/* Decorative orbs */}
      <div className="orb w-96 h-96 bg-blue-500 top-10 -left-24" style={{ opacity: 0.12 }} aria-hidden="true" />
      <div className="orb w-80 h-80 bg-yellow-400 bottom-20 right-0" style={{ opacity: 0.1 }} aria-hidden="true" />
      <div className="orb w-64 h-64 bg-blue-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ opacity: 0.06 }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20">
        <div className="max-w-4xl">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-yellow-400/30 mb-8">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F5D060" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">
              Trusted by Fortune 500 Executives &amp; TEDx Speakers
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-white leading-tight mb-6">
            <span className="block text-4xl sm:text-5xl lg:text-7xl font-bold">
              Command Every Room.
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-7xl font-bold mt-2">
              Own Every Stage.
            </span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl font-normal italic text-slate-300 mt-3">
              Leave Every Audience Transformed.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mb-10 font-light">
            I work with CEOs, executives, and thought leaders to architect the kind of
            presence and communication mastery that earns standing ovations—and
            seven-figure opportunities.
          </p>

          {/* CTA group */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-slate-900 gradient-gold hover:opacity-90 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-yellow-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              Apply for Coaching
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#talks"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white border border-white/30 hover:bg-white/10 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
              </svg>
              Watch a Keynote
            </a>
          </div>

          {/* Social proof numbers */}
          <div className="mt-16 flex flex-wrap gap-8 sm:gap-12">
            {[
              { value: "500+", label: "Executives Coached" },
              { value: "3M+", label: "Audience Members Reached" },
              { value: "40+", label: "Countries Spoken In" },
              { value: "$2M+", label: "Average Client ROI" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-gradient-gold">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500" aria-hidden="true">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-slate-500" />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
