import React from "react";
import Link from "next/link";
import ProductItem from "@/components/Common/ProductItem";
import shopData from "@/components/Shop/shopData";

const NewArrival = () => {
  return (
    <section className="overflow-hidden pt-14">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="section-label">
              <span className="w-5 h-0.5 bg-amber inline-block rounded-full"></span>
              This Week
            </span>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link href="/shop-with-sidebar" className="btn-outline text-sm">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7.5 gap-y-9">
          {shopData.map((item, key) => (
            <ProductItem item={item} key={key} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
