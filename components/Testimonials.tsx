const testimonials = [
  {
    quote: "Within 60 days of working with Marcus, I closed a $40M Series B and got a standing ovation at our company all-hands. I went from terrified to electric.",
    name: "James Thornton",
    role: "CEO, Ascend Ventures",
    initials: "JT",
    bg: "bg-blue-600",
  },
  {
    quote: "Marcus taught me that presence isn't something you're born with—it's a skill you build. My speaking fee has tripled. My confidence is unrecognizable.",
    name: "Priya Nair",
    role: "Chief People Officer, Luminary Tech",
    initials: "PN",
    bg: "bg-purple-600",
  },
  {
    quote: "I've worked with 5 different coaches over my career. None of them come close to what Marcus delivers. The ROI is extraordinary.",
    name: "David Mercer",
    role: "Managing Partner, Pinnacle Capital",
    initials: "DM",
    bg: "bg-slate-700",
  },
  {
    quote: "My TEDx talk went from a rough draft to 2.1M views in 3 months. Marcus didn't just coach me—he co-created something extraordinary.",
    name: "Sofia Marchetti",
    role: "Founder, Aria Institute",
    initials: "SM",
    bg: "bg-rose-600",
  },
  {
    quote: "I was promoted to EVP two months after completing the program. My new communication presence was directly cited by the board. Worth every penny.",
    name: "Tyler Weston",
    role: "EVP Strategy, NovaCorp",
    initials: "TW",
    bg: "bg-emerald-700",
  },
  {
    quote: "Marcus helped me find my voice after 15 years of hiding behind data and slides. Now I lead conversations, not follow them.",
    name: "Helen Zhang",
    role: "CTO, Meridian Systems",
    initials: "HZ",
    bg: "bg-amber-700",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white" aria-label="Client testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-yellow-600 mb-4">
            Results
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Words from the Leaders Who&rsquo;ve Been Transformed
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="glass-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4" aria-label="5 star rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#B8960C" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.bg} flex items-center justify-center shrink-0`}
                  aria-hidden="true"
                >
                  <span className="text-white text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-slate-900 font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Aggregate trust indicator */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
          <div className="flex gap-0.5" aria-label="5 star aggregate rating">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#B8960C" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <div>
            <span className="font-display text-2xl font-bold text-slate-900">4.97 / 5.0</span>
            <span className="text-slate-400 text-sm ml-2">from 300+ verified client reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
