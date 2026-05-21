import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark overflow-hidden">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
        {/* Top section */}
        <div className="flex flex-wrap xl:flex-nowrap gap-10 xl:gap-16 xl:justify-between pt-16 xl:pt-20 pb-10 xl:pb-14">
          {/* Brand column */}
          <div className="max-w-[300px] w-full">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="3" y1="6" x2="21" y2="6" stroke="#0F172A" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M16 10a4 4 0 01-8 0" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="font-bold text-xl text-white tracking-tight">
                Luxe<span className="text-amber">Cart</span>
              </span>
            </Link>

            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Premium shopping experience for the modern lifestyle. Curated collections, unbeatable quality.
            </p>

            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#F59E0B"/>
                </svg>
                350 Fifth Avenue, New York, NY 10118, United States
              </li>
              <li>
                <a href="tel:+18005893274" className="flex items-center gap-3 text-white/60 hover:text-amber transition-colors duration-200">
                  <svg className="flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M4.7177 3.0919C5.94388 1.80096 7.9721 2.04283 8.98569 3.47641L10.2467 5.25989C11.0574 6.40656 10.9889 8.00073 10.0214 9.0194L9.7765 9.27719C9.76142 9.31935 9.7287 9.43513 9.7609 9.65489C9.82765 10.1104 10.1793 11.0361 11.607 12.5392C13.0391 14.0469 13.9078 14.4023 14.3103 14.4677C14.484 14.4959 14.5748 14.4714 14.6038 14.4612L15.0124 14.031C15.8862 13.111 17.2485 12.9298 18.347 13.5621L20.2575 14.6617C21.8904 15.6016 22.2705 17.9008 20.9655 19.2747L19.545 20.7703C19.1016 21.2371 18.497 21.6355 17.75 21.7092C15.9261 21.8893 11.701 21.6548 7.27161 16.9915C3.13844 12.64 2.35326 8.85513 2.25401 7.00591C2.20497 6.09224 2.61224 5.30855 3.1481 4.7444L4.7177 3.0919Z" fill="#F59E0B"/>
                  </svg>
                  (+1) 800-589-3274
                </a>
              </li>
              <li>
                <a href="mailto:hello@luxecart.com" className="flex items-center gap-3 text-white/60 hover:text-amber transition-colors duration-200">
                  <svg className="flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M9.94358 3.25H14.0564C15.8942 3.24998 17.3498 3.24997 18.489 3.40314C19.6614 3.56076 20.6104 3.89288 21.3588 4.64124C22.1071 5.38961 22.4392 6.33856 22.5969 7.51098C22.75 8.65019 22.75 10.1058 22.75 11.9436V12.0564C22.75 13.8942 22.75 15.3498 22.5969 16.489C22.4392 17.6614 22.1071 18.6104 21.3588 19.3588C20.6104 20.1071 19.6614 20.4392 18.489 20.5969C17.3498 20.75 15.8942 20.75 14.0564 20.75H9.94359C8.10583 20.75 6.65019 20.75 5.51098 20.5969C4.33856 20.4392 3.38961 20.1071 2.64124 19.3588C1.89288 18.6104 1.56076 17.6614 1.40314 16.489C1.24997 15.3498 1.24998 13.8942 1.25 12.0564V11.9436C1.24998 10.1058 1.24997 8.65019 1.40314 7.51098C1.56076 6.33856 1.89288 5.38961 2.64124 4.64124C3.38961 3.89288 4.33856 3.56076 5.51098 3.40314C6.65019 3.24997 8.10582 3.24998 9.94358 3.25ZM5.42383 7.51986C5.68901 7.20165 6.16193 7.15866 6.48014 7.42383L8.63903 9.22291C9.57199 10.0004 10.2197 10.5384 10.7666 10.8901C11.2959 11.2306 11.6549 11.3449 12 11.3449C12.3451 11.3449 12.7041 11.2306 13.2334 10.8901C13.7803 10.5384 14.428 10.0004 15.361 9.22291L17.5199 7.42383C17.8381 7.15866 18.311 7.20165 18.5762 7.51986C18.8413 7.83807 18.7983 8.31099 18.4801 8.57617L16.2836 10.4066C15.3973 11.1452 14.6789 11.7439 14.0448 12.1517C13.3843 12.5765 12.7411 12.8449 12 12.8449C11.2589 12.8449 10.6157 12.5765 9.95518 12.1517C9.32112 11.7439 8.60272 11.1452 7.71636 10.4066L5.51986 8.57617C5.20165 8.31099 5.15866 7.83807 5.42383 7.51986Z" fill="#F59E0B"/>
                  </svg>
                  hello@luxecart.com
                </a>
              </li>
            </ul>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-7">
              {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={`${name} Social Link`}
                  className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-amber hover:text-dark transition-all duration-200"
                >
                  <svg className="fill-current" width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div className="w-full sm:w-auto">
            <h3 className="mb-6 text-base font-semibold text-white">Shop</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {["New Arrivals", "Best Sellers", "Sale & Offers", "Brands", "Gift Cards"].map((item) => (
                <li key={item}>
                  <a className="text-white/60 hover:text-amber transition-colors duration-200" href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account column */}
          <div className="w-full sm:w-auto">
            <h3 className="mb-6 text-base font-semibold text-white">Account</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {["My Account", "Order History", "Wishlist", "Track Order", "Returns"].map((item) => (
                <li key={item}>
                  <a className="text-white/60 hover:text-amber transition-colors duration-200" href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help column */}
          <div className="w-full sm:w-auto">
            <h3 className="mb-6 text-base font-semibold text-white">Help</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {["FAQ", "Shipping Policy", "Refund Policy", "Privacy Policy", "Contact Us"].map((item) => (
                <li key={item}>
                  <a className="text-white/60 hover:text-amber transition-colors duration-200" href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* App download */}
          <div className="w-full sm:w-auto">
            <h3 className="mb-6 text-base font-semibold text-white">Get the App</h3>
            <p className="text-white/60 text-sm mb-5">Save $5 on your first app order</p>
            <div className="flex flex-col gap-3">
              <a href="#" className="inline-flex items-center gap-3 py-2.5 px-5 bg-white/10 hover:bg-amber/20 border border-white/20 hover:border-amber/40 text-white rounded-xl transition-all duration-200">
                <svg className="fill-current flex-shrink-0" width="22" height="22" viewBox="0 0 34 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.8447 6.45441C22.8692 5.25759 23.5939 3.59697 23.5939 1.93635C23.5939 1.70607 23.5741 1.47254 23.5313 1.28442C21.8645 1.34605 19.8815 2.37745 18.6857 3.74292C17.7469 4.79379 16.8707 6.45441 16.8707 8.13773C16.8707 8.39076 16.9135 8.64369 16.9333 8.72476C17.0387 8.74426 17.21 8.76694 17.3813 8.76694C18.8768 8.76694 20.7577 7.78094 21.8447 6.45441Z" fill=""/>
                </svg>
                <div>
                  <span className="block text-xs text-white/50">Download on the</span>
                  <p className="font-semibold text-sm">App Store</p>
                </div>
              </a>
              <a href="#" className="inline-flex items-center gap-3 py-2.5 px-5 bg-amber/20 hover:bg-amber/30 border border-amber/40 text-white rounded-xl transition-all duration-200">
                <svg className="fill-current flex-shrink-0" width="22" height="22" viewBox="0 0 34 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.45764 1.03125L19.9718 15.5427L23.7171 11.7973C18.5993 8.69224 11.7448 4.52679 8.66206 2.65395L6.59681 1.40278C6.23175 1.18039 5.84088 1.06062 5.45764 1.03125Z" fill=""/>
                </svg>
                <div>
                  <span className="block text-xs text-white/50">Get it on</span>
                  <p className="font-semibold text-sm">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-wrap gap-5 items-center justify-between">
            <p className="text-white/50 text-sm">
              &copy; {year} LuxeCart. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-white/50 text-sm font-medium">We Accept:</span>
              <div className="flex flex-wrap items-center gap-4">
                {[
                  { src: "/images/payment/payment-01.svg", alt: "visa", w: 50, h: 18 },
                  { src: "/images/payment/payment-02.svg", alt: "paypal", w: 16, h: 18 },
                  { src: "/images/payment/payment-03.svg", alt: "mastercard", w: 28, h: 20 },
                  { src: "/images/payment/payment-04.svg", alt: "apple pay", w: 44, h: 18 },
                  { src: "/images/payment/payment-05.svg", alt: "google pay", w: 46, h: 18 },
                ].map((p) => (
                  <a key={p.alt} href="#" aria-label={`Pay with ${p.alt}`} className="opacity-60 hover:opacity-100 transition-opacity duration-200">
                    <Image src={p.src} alt={p.alt} width={p.w} height={p.h} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
