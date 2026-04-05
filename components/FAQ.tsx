"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Who is this for?",
    a: "My programs are designed for senior executives, founders, C-suite leaders, and high-potential professionals who are ready to invest seriously in their communication. If you're a mid-level manager on a budget, I'm probably not the right fit—yet.",
  },
  {
    q: "How is this different from Toastmasters or group courses?",
    a: "Toastmasters builds confidence through repetition. I build transformation through precision. Every session is architected around your specific context, stakes, and communication gaps. You also get direct access to two decades of elite coaching experience—not a script.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most clients notice measurable changes within the first two to three sessions. Full transformation—where you've internalized new instincts—typically takes 60–90 days of consistent work.",
  },
  {
    q: "Do you offer group training for teams?",
    a: "Yes, through the Elite Retainer and custom corporate engagements. Leadership teams, sales organizations, and investor-facing teams are common contexts. Contact me to discuss scope.",
  },
  {
    q: "Can I apply if I'm based outside the US?",
    a: "Absolutely. I work with clients across 40+ countries via video sessions. For on-site intensive work and event coaching, I travel globally.",
  },
  {
    q: "What's the application process?",
    a: "Submit an inquiry through this page. Within 48 hours, my team will reach out to schedule a 20-minute discovery call. If we're a strong fit, we'll discuss the best program and move forward from there.",
  },
  {
    q: "Is there a guarantee?",
    a: "I don't offer refunds—because I've never had a client ask for one. But I do offer this: if you do the work and we don't exceed your goals, I'll continue working with you at no additional charge until we do.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white" aria-label="Frequently asked questions">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-yellow-600 mb-4">
            FAQ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Common Questions
          </h2>
        </div>

        <dl className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="border border-slate-200 rounded-xl overflow-hidden"
            >
              <dt>
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-slate-50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow-400"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
                    {faq.q}
                  </span>
                  <span className={`shrink-0 text-yellow-600 transition-transform duration-200 ${open === i ? "rotate-45" : ""}`} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
              </dt>
              <dd
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
