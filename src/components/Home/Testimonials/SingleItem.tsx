import React from "react";
import { Testimonial } from "@/types/testimonial";
import Image from "next/image";

const SingleItem = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-3 p-6 sm:p-8 m-1 hover:border-amber/40 hover:shadow-lg transition-all duration-300 flex flex-col gap-5">
      {/* Stars */}
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill="#F59E0B" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8l-2.78 1.55.53-3.09L1.5 4.27l3.11-.45L6 1z"/>
          </svg>
        ))}
      </div>

      {/* Quote */}
      <div className="relative">
        <svg className="absolute -top-1 -left-1 text-amber/20 fill-current" width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
        <p className="text-dark-3 text-sm leading-relaxed pl-6">{testimonial.review}</p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-3">
        <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={testimonial.authorImg}
            alt={testimonial.authorName}
            width={44}
            height={44}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-dark">{testimonial.authorName}</h3>
          <p className="text-xs text-amber font-medium">{testimonial.authorRole}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
