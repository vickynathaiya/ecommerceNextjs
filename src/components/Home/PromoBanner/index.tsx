import React from "react";
import Image from "next/image";

const PromoBanner = () => {
  return (
    <section className="overflow-hidden py-16">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">

        {/* Big promo banner */}
        <div className="relative z-1 overflow-hidden rounded-2xl bg-gradient-to-br from-dark via-dark-2 to-[#1a1a2e] py-14 lg:py-20 xl:py-24 px-6 sm:px-10 lg:px-16 xl:px-20 mb-6">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-amber/5 rounded-full translate-y-1/2 blur-2xl pointer-events-none" />

          <div className="max-w-[500px] w-full relative z-10">
            <span className="inline-flex items-center gap-2 bg-amber/20 text-amber text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block"></span>
              Featured Deal
            </span>
            <p className="font-medium text-white/70 text-lg mb-2">Apple iPhone 14 Plus</p>
            <h2 className="font-black text-white text-3xl lg:text-5xl xl:text-6xl mb-4 leading-tight">
              UP TO <span className="text-amber">30% OFF</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-[380px] mb-8">
              iPhone 14 has the same superspeedy chip that&apos;s in iPhone 13 Pro — A15 Bionic with a 5-core GPU, powering all the latest features.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold text-sm text-dark bg-amber rounded-xl py-3 px-8 hover:bg-amber-dark transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Shop Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          <Image
            src="/images/promo/promo-01.png"
            alt="iPhone promo"
            className="absolute bottom-0 right-6 lg:right-24 -z-1 opacity-90"
            width={260}
            height={330}
          />
        </div>

        {/* Two small banners */}
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          {/* Banner 1 */}
          <div className="relative z-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d2137] to-[#0a3d2e] py-10 xl:py-14 px-6 sm:px-8 xl:px-10">
            <div className="absolute inset-0 bg-teal/5 pointer-events-none" />
            <Image
              src="/images/promo/promo-02.png"
              alt="Treadmill promo"
              className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-8 -z-1 opacity-80"
              width={220}
              height={220}
            />
            <div className="text-right relative z-10">
              <span className="inline-block bg-teal/20 text-teal text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
                Fitness
              </span>
              <p className="text-white/70 text-base mb-1">Foldable Motorised Treadmill</p>
              <h2 className="font-black text-white text-2xl lg:text-3xl mb-2">
                Workout At Home
              </h2>
              <p className="font-bold text-teal text-xl mb-6">Flat 20% off</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-semibold text-sm text-white bg-teal rounded-xl py-2.5 px-7 hover:bg-teal-dark transition-all duration-200 hover:-translate-y-0.5"
              >
                Grab Now
              </a>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative z-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2d1a0e] to-[#1a0f05] py-10 xl:py-14 px-6 sm:px-8 xl:px-10">
            <div className="absolute inset-0 bg-orange/5 pointer-events-none" />
            <Image
              src="/images/promo/promo-03.png"
              alt="Apple Watch promo"
              className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 -z-1 opacity-80"
              width={190}
              height={190}
            />
            <div className="relative z-10">
              <span className="inline-block bg-orange/20 text-orange text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
                Wearables
              </span>
              <p className="text-white/70 text-base mb-1">Apple Watch Ultra</p>
              <h2 className="font-black text-white text-2xl lg:text-3xl mb-2">
                Up to <span className="text-orange">40%</span> off
              </h2>
              <p className="text-white/60 text-sm max-w-[240px] mb-6">
                Aerospace-grade titanium case. Built for the extraordinary.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-semibold text-sm text-white bg-orange rounded-xl py-2.5 px-7 hover:bg-orange-dark transition-all duration-200 hover:-translate-y-0.5"
              >
                Buy Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
