import React from "react";
import SingleItem from "./SingleItem";
import Link from "next/link";
import shopData from "@/components/Shop/shopData";

const BestSeller = () => {
  return (
    <section className="overflow-hidden pt-14">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="section-label">
              <span className="w-5 h-0.5 bg-amber inline-block rounded-full"></span>
              This Month
            </span>
            <h2 className="section-title">Best Sellers</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7.5">
          {shopData.slice(1, 7).map((item, key) => (
            <SingleItem item={item} key={key} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop-without-sidebar"
            className="btn-outline"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
