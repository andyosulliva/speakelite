const plans = [
  {
    name: "Keynote Intensive",
    tag: "One-Time Engagement",
    price: "$8,500",
    period: "per keynote",
    description: "For executives and leaders who need to deliver one career-defining talk—flawlessly.",
    features: [
      "Full keynote script architecture & narrative design",
      "3 x 2-hour private coaching sessions",
      "Vocal delivery & presence calibration",
      "Slide deck review & visual storytelling",
      "Day-of performance preparation call",
      "30-day post-event follow-up support",
    ],
    cta: "Apply Now",
    highlight: false,
  },
  {
    name: "Executive Mastery",
    tag: "Most Popular",
    price: "$24,000",
    period: "90-day program",
    description: "The full transformation. For leaders who want to become the most compelling person in every room they enter.",
    features: [
      "Everything in Keynote Intensive",
      "Weekly 1:1 coaching sessions (12 total)",
      "Board & investor pitch coaching",
      "Media & podcast appearance training",
      "Storytelling & persuasion masterclass",
      "On-site coaching at a live event",
      "Unlimited voice/video message feedback",
      "Priority scheduling & direct access",
    ],
    cta: "Apply for Mastery",
    highlight: true,
  },
  {
    name: "Elite Retainer",
    tag: "For Top Executives",
    price: "$8,000",
    period: "per month",
    description: "Ongoing access for leaders who are always on stage, in the boardroom, or in the media.",
    features: [
      "Everything in Executive Mastery",
      "Unlimited coaching sessions",
      "24/7 WhatsApp access for prep",
      "Annual communication strategy review",
      "Ghost-writing for speeches & talks",
      "Media training for high-stakes interviews",
      "Keynote development from concept to stage",
      "Quarterly in-person intensive (travel included)",
    ],
    cta: "Inquire About Retainer",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="programs" className="py-24 bg-slate-50" aria-label="Programs and pricing">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-yellow-600 mb-4">
            Programs
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
            Invest in the Voice That Changes Everything
          </h2>
          <p className="text-slate-500 leading-relaxed">
            Every program is by application only. I work with a select group of clients
            each quarter to ensure transformative, undivided results.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-2xl overflow-hidden shadow-lg transition-transform duration-200 hover:-translate-y-1 ${
                plan.highlight
                  ? "ring-2 ring-yellow-400 shadow-yellow-100"
                  : "border border-slate-200"
              }`}
            >
              {plan.highlight && (
                <div className="gradient-gold text-center py-2">
                  <span className="text-slate-900 text-xs font-bold tracking-widest uppercase">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="bg-white p-8">
                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${
                  plan.highlight ? "text-yellow-600" : "text-slate-400"
                }`}>
                  {!plan.highlight ? plan.tag : ""}
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {plan.description}
                </p>
                <div className="flex items-end gap-1 mb-8">
                  <span className="font-display text-4xl font-bold text-slate-900">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 text-sm pb-1">/{plan.period.split(" ")[1] || "engagement"}</span>
                </div>

                <a
                  href="#contact"
                  className={`w-full flex items-center justify-center py-3.5 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-yellow-400 ${
                    plan.highlight
                      ? "gradient-gold text-slate-900 hover:opacity-90 shadow-lg shadow-yellow-200"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {plan.cta}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="ml-2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>

                <div className="section-divider my-6" />

                <ul className="space-y-3" role="list">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5 text-emerald-500" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" stroke="currentColor" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-600 text-sm leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-10">
          Not sure which program is right for you?{" "}
          <a href="#contact" className="text-yellow-600 font-medium underline-animate cursor-pointer hover:text-yellow-700 transition-colors">
            Book a free 20-minute discovery call.
          </a>
        </p>
      </div>
    </section>
  );
}
