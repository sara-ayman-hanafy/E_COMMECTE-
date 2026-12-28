import { ProductInterface } from "@/interfaces/product.interface";
import React from "react";
import Image from "next/image";

import Link from "next/link";
//import ProductitemBtn from "../products/_components/productitemBtn"; //2
// import ProductitemBtn from "../products/_components/productitemBtn";
import ProductitemBtn from "../_components/ProductitemBtn";
export default function ProductItem({ prod }: { prod: ProductInterface }) {
  
  return (
    <div className="group border border-gray-200 rounded-md hover:shadow-lg hover:border-green-500 transition-all">
      <div className="p-5">
        <Link href={`/products/${prod._id}`}>
        <Image width={300} height={300} src={prod.imageCover} className="w-full" alt={prod.title} />
        <span className="text-main">{prod.category.name}</span>
        <p className="line-clamp-1">{prod.title}</p>

        <div className="flex justify-between my-5 items-center">
          <span>{prod.price} EGP</span>
          <span>
            {prod.ratingsAverage}
            <i className="fa-solid fa-star text-rating"></i>
          </span>
        </div>
        </Link>
       <ProductitemBtn id={prod._id}></ProductitemBtn>
      </div>
    </div>
  );
}
