"use client";

import React from "react";

import dynamic from "next/dynamic";

const ScrollCarousel1 = dynamic(
  () => import("./MyCarousel"),
  { ssr: false }
);

const CarouselDisplay = ({}) => {
  return (
    <div className='py-20'>
      <h1 className='flex items-center justify-center text-[40px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[80px] pb-20'>
        Take a look
      </h1>
      <ScrollCarousel1 />
    </div>
  );
};

export default CarouselDisplay;
