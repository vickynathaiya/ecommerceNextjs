import { Category } from "@/types/category";
import React from "react";
import Image from "next/image";

const SingleItem = ({ item }: { item: Category }) => {
  return (
    <a
      href="#"
      className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-gray-3 bg-white hover:border-amber/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-20 h-20 rounded-2xl bg-gray-1 group-hover:bg-amber/10 flex items-center justify-center transition-colors duration-300">
        <Image
          src={item.img}
          alt={item.title}
          width={52}
          height={52}
          className="object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="text-sm font-semibold text-dark group-hover:text-amber transition-colors duration-200 text-center leading-tight">
        {item.title}
      </h3>
    </a>
  );
};

export default SingleItem;
