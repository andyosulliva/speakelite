export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 border-t border-white/10 py-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-display text-xl font-bold">
              <span className="text-gradient-gold">Marcus</span>
              <span className="text-white ml-2">Ellington</span>
            </span>
            <p className="text-slate-500 text-xs mt-1">
              World-Class Keynote Speaker &amp; Executive Communication Coach
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500" role="list">
              {["About", "Programs", "Testimonials", "Talks", "FAQ", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-slate-300 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="section-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>&copy; {year} Marcus Ellington. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
