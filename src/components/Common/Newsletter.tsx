import React from "react";

const Newsletter = () => {
  return (
    <section className="overflow-hidden py-16">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
        <div className="relative z-1 overflow-hidden rounded-2xl bg-gradient-to-br from-dark via-dark-2 to-[#1a1a2e] px-6 sm:px-10 xl:px-16 py-14">
          {/* Glow effects */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-amber/10 rounded-full -translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber/5 rounded-full translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-[480px] w-full">
              <span className="inline-flex items-center gap-2 bg-amber/20 text-amber text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block"></span>
                Newsletter
              </span>
              <h2 className="font-black text-white text-2xl sm:text-3xl xl:text-4xl mb-3 leading-tight">
                Don&apos;t Miss Out on <span className="text-amber">Exclusive Deals</span>
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Subscribe and be the first to know about new arrivals, flash sales, and members-only discounts.
              </p>
            </div>

            <div className="max-w-[460px] w-full">
              <form>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-xl py-3.5 px-5 outline-none focus:bg-white/15 focus:border-amber/60 transition-all duration-200 text-sm"
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 inline-flex items-center justify-center gap-2 font-semibold text-sm text-dark bg-amber rounded-xl py-3.5 px-7 hover:bg-amber-dark transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    Subscribe
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
                <p className="text-white/40 text-xs mt-3">
                  No spam, ever. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
