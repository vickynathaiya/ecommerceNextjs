import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";

const Hero = () => {
  return (
    <section className="overflow-hidden pt-[120px] sm:pt-[100px] lg:pt-[88px]">
      <div className="w-full">
        <HeroCarousel />
      </div>
      <HeroFeature />
    </section>
  );
};

export default Hero;
