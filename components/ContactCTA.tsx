"use client";
import { useState } from "react";

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, wire to your CRM / email service
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 hero-bg relative overflow-hidden" aria-label="Contact and application form">
      {/* Orbs */}
      <div className="orb w-96 h-96 bg-blue-500 -top-20 -right-20" style={{ opacity: 0.10 }} aria-hidden="true" />
      <div className="orb w-64 h-64 bg-yellow-400 bottom-10 left-10" style={{ opacity: 0.08 }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-yellow-400 mb-4">
              Apply Now
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to Become Undeniably Compelling?
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Applications are reviewed on a rolling basis. I only accept clients
              I&rsquo;m confident I can transform. Fill out the form and a member of my
              team will be in touch within 48 hours.
            </p>

            <ul className="space-y-4" role="list">
              {[
                "Free 20-minute discovery call with my team",
                "No hard sell—just an honest conversation",
                "Limited spots available each quarter",
                "100% confidential application",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-yellow-400 shrink-0" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" stroke="currentColor" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-slate-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <div className="glass-dark rounded-2xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Application Received</h3>
                <p className="text-slate-400 leading-relaxed">
                  Thank you, {form.name}. My team will review your application and reach
                  out within 48 hours to schedule your discovery call.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Application form">
                <h3 className="font-display text-2xl font-bold text-white mb-6">
                  Start Your Application
                </h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">
                      Full Name <span className="text-red-400" aria-label="required">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-yellow-400/60 focus:ring-1 focus:ring-yellow-400/40 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                      Work Email <span className="text-red-400" aria-label="required">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-yellow-400/60 focus:ring-1 focus:ring-yellow-400/40 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-1.5">
                      Current Role / Title
                    </label>
                    <input
                      id="role"
                      type="text"
                      autoComplete="organization-title"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      placeholder="e.g. CEO, VP of Sales, Founder"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-yellow-400/60 focus:ring-1 focus:ring-yellow-400/40 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1.5">
                      What&rsquo;s your biggest communication challenge?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me what's holding you back or what you want to achieve..."
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-500 text-sm resize-none focus:outline-none focus:border-yellow-400/60 focus:ring-1 focus:ring-yellow-400/40 transition-colors duration-200"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-4 rounded-full font-semibold text-slate-900 gradient-gold hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-lg shadow-yellow-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
                >
                  Submit Application
                </button>
                <p className="text-center text-slate-500 text-xs mt-4">
                  By submitting, you agree to be contacted by our team. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
