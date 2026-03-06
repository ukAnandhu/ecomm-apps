"use client"

import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { useProductStore } from "@/store/productStore";

export default function BestSeller() {
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Use products 10 to 15 as "Best Sellers" for variety
  const bestSellerProducts = products.slice(10, 15);

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">

      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <h2 className="text-[28px] tracking-wide font-medium text-gray-700">
            BEST SELLER
          </h2>
          <div className="w-10 h-[2px] bg-gray-400"></div>
        </div>
        <p className="text-gray-500 text-[15px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, doloremque!
        </p>
      </div>

      <div className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-x-6
        gap-y-10
      ">
        {bestSellerProducts.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
          />
        ))}
      </div>

    </section>
  );
}