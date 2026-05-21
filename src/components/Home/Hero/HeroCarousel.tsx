"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    badge: "New Collection 2025",
    discount: "40%",
    title: "True Wireless Noise Cancelling Headphone",
    desc: "Immersive sound, all-day comfort. Experience music the way it was meant to be heard.",
    img: "/images/hero/hero-01.png",
    cta: "Shop Now",
    bg: "from-dark via-dark-2 to-[#1a1a2e]",
  },
  {
    badge: "Limited Time Offer",
    discount: "30%",
    title: "iPhone 14 Pro Max — Power Meets Elegance",
    desc: "The most advanced iPhone ever. Dynamic Island, 48MP camera, and all-day battery life.",
    img: "/images/hero/hero-02.png",
    cta: "Explore Now",
    bg: "from-[#0f172a] via-[#1e1b4b] to-[#0f172a]",
  },
  {
    badge: "Best Seller",
    discount: "25%",
    title: "Apple Watch Ultra — Built for the Extraordinary",
    desc: "Precision dual-frequency GPS, up to 60 hours battery, and a titanium case that goes anywhere.",
    img: "/images/hero/hero-03.png",
    cta: "Buy Now",
    bg: "from-[#0f172a] via-[#1c1917] to-[#0f172a]",
  },
];

const HeroCarousal = () => {
  return (
    <Swiper
      spaceBetween={0}
      centeredSlides={true}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className={`relative bg-gradient-to-br ${slide.bg} min-h-[420px] sm:min-h-[480px] flex items-center overflow-hidden`}>
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl pointer-events-none" />

            <div className="flex items-center flex-col-reverse sm:flex-row w-full px-6 sm:px-10 lg:px-14 py-10 sm:py-0 gap-6">
              {/* Text */}
              <div className="max-w-[420px] w-full py-8 sm:py-16 lg:py-20">
                <span className="inline-flex items-center gap-2 bg-amber/20 text-amber text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block"></span>
                  {slide.badge}
                </span>

                <div className="flex items-end gap-3 mb-5">
                  <span className="font-black text-5xl sm:text-6xl lg:text-7xl text-amber leading-none">{slide.discount}</span>
                  <span className="text-white/70 text-lg font-medium mb-2">OFF</span>
                </div>

                <h1 className="font-bold text-white text-xl sm:text-2xl lg:text-3xl mb-4 leading-snug">
                  {slide.title}
                </h1>
                <p className="text-white/60 text-sm leading-relaxed mb-8">{slide.desc}</p>

                <div className="flex items-center gap-4">
                  <Link
                    href="/shop-with-sidebar"
                    className="inline-flex items-center gap-2 font-semibold text-sm text-dark bg-amber rounded-xl py-3 px-7 hover:bg-amber-dark transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    {slide.cta}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                  <Link href="/shop-with-sidebar" className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200">
                    View All →
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="flex-1 flex justify-center items-end relative">
                <div className="absolute inset-0 bg-amber/10 rounded-full blur-3xl scale-75 pointer-events-none" />
                <Image
                  src={slide.img}
                  alt={slide.title}
                  width={320}
                  height={340}
                  className="relative z-10 drop-shadow-2xl object-contain max-h-[300px] sm:max-h-[360px]"
                />
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousal;
