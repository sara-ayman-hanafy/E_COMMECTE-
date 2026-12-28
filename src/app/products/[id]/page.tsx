
import getSingleProducts from '@/apis/singleProduct.api';
import React from 'react'
import Image from 'next/image';

import ProductitemBtn from '../_components/productitemBtn';

export default async function page({ params }: { params: { id: string } }) {
    const { id } = params
    const data = await getSingleProducts(id);


    return (
        <div className='flex flex-wrap items-center w-max-7xl mx-auto'>
            <div className=' w-full md:w-1/3 '>
                <Image src={data.imageCover} width={300} height={300} className='w-full h-auto object-cover' alt={''} />
            </div>
            <div className=' w-full md:w-2/3 p-4'>
                <h3 className='text-2xl font-bold m-4'>{data.title}</h3>
                <p className='text-gray-400 my-3'>{data.description}</p>
                <p>{data.category.name}</p>
                <div className="flex justify-between my-5 items-center p-4">
                    <span>{data.price} EGP</span>
                    <span>
                        {data.ratingsAverage}
                        <i className="fa-solid fa-star text-rating"></i>
                    </span>
                </div>
                   <ProductitemBtn id={data._id}></ProductitemBtn>
                    
                </div>
        </div>
    )
}
