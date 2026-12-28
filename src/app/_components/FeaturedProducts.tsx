import getProducts from '@/apis/products.api';
import { ProductInterface } from '@/interfaces/product.interface';
import React from 'react';
import ProductItem from './ProductItem';

export default async function FeaturedProducts() {
  const data: ProductInterface[] = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  {data.map((prod) => (
    <ProductItem key={prod._id} prod={prod} />
  ))}
</div>

  );
}
