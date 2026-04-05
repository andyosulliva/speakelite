const steps = [
  {
    number: "01",
    label: "The Problem",
    title: "You're Brilliant—But the Room Doesn't Know It",
    body: "Your ideas are worth millions. But if your delivery doesn't match your intellect, deals fall through, promotions pass you by, and your message never lands with the weight it deserves.",
    color: "from-red-500/10 to-orange-500/10",
    accent: "text-red-500",
    border: "border-red-100",
  },
  {
    number: "02",
    label: "The Method",
    title: "A Proven System Built on 20 Years of Elite Coaching",
    body: "We diagnose your unique voice, strip away what's holding you back, and rebuild your presence from the ground up—using a framework that's produced over 500 successful transformations.",
    color: "from-blue-500/10 to-indigo-500/10",
    accent: "text-blue-600",
    border: "border-blue-100",
  },
  {
    number: "03",
    label: "The Outcome",
    title: "Command, Influence & Opportunities That Find You",
    body: "Clients routinely land keynote deals, close board-level fundraises, and accelerate their careers within 90 days of working with me. This isn't coaching—it's a strategic investment.",
    color: "from-emerald-500/10 to-teal-500/10",
    accent: "text-emerald-600",
    border: "border-emerald-100",
  },
];

export default function Transformation() {
  return (
    <section className="py-24 bg-slate-950" aria-label="The transformation process">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-yellow-500 mb-4">
            The Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            From Hidden Potential to Undeniable Presence
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <article
              key={step.number}
              className={`relative rounded-2xl p-8 bg-gradient-to-br ${step.color} border ${step.border} border-opacity-20`}
              style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}
            >
              <div className={`font-display text-6xl font-bold ${step.accent} opacity-30 mb-4 leading-none`} aria-hidden="true">
                {step.number}
              </div>
              <p className={`text-xs font-semibold tracking-widest uppercase ${step.accent} mb-3`}>
                {step.label}
              </p>
              <h3 className="font-display text-xl font-bold text-white mb-4 leading-snug">
                {step.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
