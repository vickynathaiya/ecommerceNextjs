"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const CounDown = () => {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const deadline = "December, 31, 2025";

  const getTime = () => {
    const time = Date.parse(deadline) - Date.now();
    if (time > 0) {
      setDays(Math.floor(time / (1000 * 60 * 60 * 24)));
      setHours(Math.floor((time / (1000 * 60 * 60)) % 24));
      setMinutes(Math.floor((time / 1000 / 60) % 60));
      setSeconds(Math.floor((time / 1000) % 60));
    }
  };

  useEffect(() => {
    const interval = setInterval(() => getTime(), 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => (n < 10 ? "0" + n : n);

  const timeUnits = [
    { value: pad(days), label: "Days" },
    { value: pad(hours), label: "Hours" },
    { value: pad(minutes), label: "Mins" },
    { value: pad(seconds), label: "Secs" },
  ];

  return (
    <section className="overflow-hidden py-16">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="relative overflow-hidden z-1 rounded-2xl bg-gradient-to-br from-dark via-dark-2 to-[#1a1a2e] p-6 sm:p-10 lg:p-14 xl:p-16">
          {/* Glow effects */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" />

          <div className="max-w-[460px] w-full relative z-10">
            <span className="inline-flex items-center gap-2 bg-amber/20 text-amber text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block animate-pulse"></span>
              Limited Time Deal
            </span>

            <h2 className="font-black text-white text-2xl lg:text-4xl xl:text-5xl mb-3 leading-tight">
              Enhance Your <span className="text-amber">Music</span> Experience
            </h2>
            <p className="text-white/60 text-sm mb-8">
              The Havit H206d — premium wired PC headphone with crystal-clear audio. Don&apos;t miss this exclusive offer.
            </p>

            {/* Countdown timer */}
            <div className="flex flex-wrap gap-4 mb-8">
              {timeUnits.map((unit, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="min-w-[68px] h-16 font-black text-2xl lg:text-3xl text-dark rounded-xl flex items-center justify-center bg-amber shadow-lg px-4 mb-2 tabular-nums">
                    {unit.value}
                  </span>
                  <span className="text-xs text-white/50 font-medium uppercase tracking-wider">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold text-sm text-dark bg-amber rounded-xl py-3 px-8 hover:bg-amber-dark transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Grab the Deal
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          <Image
            src="/images/countdown/countdown-bg.png"
            alt="bg shapes"
            className="hidden sm:block absolute right-0 bottom-0 -z-1 opacity-20"
            width={700}
            height={460}
          />
          <Image
            src="/images/countdown/countdown-01.png"
            alt="headphone product"
            className="hidden lg:block absolute right-6 xl:right-28 bottom-4 xl:bottom-8 -z-1 opacity-90"
            width={380}
            height={350}
          />
        </div>
      </div>
    </section>
  );
};

export default CounDown;
