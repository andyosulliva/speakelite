const talks = [
  {
    title: "The Anatomy of Influence",
    description: "Decode the neuroscience behind why some people command instant authority—and how to build that into your presence.",
    audience: "C-Suite & Boards",
    duration: "45–60 min",
  },
  {
    title: "Narrative Capital",
    description: "The leaders who shape industries aren't the most data-driven—they're the most compelling storytellers. Learn the framework.",
    audience: "Executives & Founders",
    duration: "60–90 min",
  },
  {
    title: "The High-Stakes Conversation",
    description: "Negotiation, fundraising, crisis communication—master the spoken word in the moments that define careers.",
    audience: "Sales & Leadership Teams",
    duration: "Full-Day Workshop",
  },
  {
    title: "Presence by Design",
    description: "How to walk into any room—boardroom, stage, or Zoom call—and immediately be the most trusted person in it.",
    audience: "All Leadership Levels",
    duration: "45–75 min",
  },
  {
    title: "The Fear of Being Seen",
    description: "A raw, honest keynote about imposter syndrome, visibility anxiety, and the transformation that waits on the other side.",
    audience: "High-Potential Professionals",
    duration: "45–60 min",
  },
  {
    title: "Beyond the Script",
    description: "Why the best communicators don't memorize—they internalize. A masterclass in authentic, prepared spontaneity.",
    audience: "TED & Conference Speakers",
    duration: "60–90 min",
  },
];

export default function Topics() {
  return (
    <section id="talks" className="py-24 bg-slate-950" aria-label="Signature keynote topics">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-yellow-500 mb-4">
            Keynotes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Signature Talks That Move Audiences
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {talks.map((talk) => (
            <article
              key={talk.title}
              className="group rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] p-6 transition-colors duration-200 cursor-default"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-yellow-300 transition-colors duration-200">
                  {talk.title}
                </h3>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-600 shrink-0 mt-0.5 group-hover:text-yellow-400 transition-colors duration-200" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {talk.description}
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/[0.06] text-slate-400 text-xs border border-white/10">
                  {talk.audience}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.06] text-slate-400 text-xs border border-white/10">
                  {talk.duration}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-slate-900 gradient-gold hover:opacity-90 transition-opacity duration-200 cursor-pointer shadow-lg shadow-yellow-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
          >
            Book Marcus for Your Event
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
