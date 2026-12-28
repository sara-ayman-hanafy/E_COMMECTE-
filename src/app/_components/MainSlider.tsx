"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import slider1 from "../../assets/images/slider1.jpeg";
import slider2 from "../../assets/images/slider2.jpeg";
import slider3 from "../../assets/images/slider3.jpeg";
import blog1 from "../../assets/images/blog1.jpeg";
import blog2 from "../../assets/images/blog2.jpeg";

import Image from "next/image";

export default function MainSlider() {
  return (
    <div className="hidden lg:flex justify-center items-center w-full py-10">
      <div className="flex w-[800px] h-[600px] overflow-hidden rounded-lg shadow-lg">

        <div className="w-2/3 h-full">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={0}
            slidesPerView={1}
            loop
            className="h-full"
          >
            <SwiperSlide>
              <Image
                src={slider1}
                alt="slider1"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                src={slider2}
                alt="slider2"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                src={slider3}
                alt="slider3"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          </Swiper>
        </div>

        <div className="w-1/3 h-full flex flex-col">
          <div className="h-1/2">
            <Image
              src={blog1}
              alt="blog1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-1/2">
            <Image
              src={blog2}
              alt="blog2"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        </div>
    </div>
       
  
  );
}
