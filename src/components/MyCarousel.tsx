"use client";

import Image from "next/image";
import React from "react";
import ScrollCarousel from "scroll-carousel-react";

const ScrollCarouselComponent = () => {
  const images: any = [
    {
      key: "1",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Mobile-Desktop-Chat-Sednio.png?t=2023-10-24T23%3A16%3A08.283Z",
      alt: "Mobile-Desktop-Chat",
    },
    {
      key: "2",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Auth-Navigation-With-Session.JPG?t=2023-10-24T23%3A15%3A35.831Z",
      alt: "Auth-Navigation-With-Session",
    },
    {
      key: "10",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Group%20Creation.JPG",
      alt: "Group-Creation",
    },
    {
      key: "3",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Dashboard-PC-Sendio.png?t=2023-10-24T23%3A15%3A51.296Z",
      alt: "Dashboard-PC-Sendio",
    },
    {
      key: "11",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Group%20Messaging.JPG",
      alt: "Group-Messaging",
    },
    {
      key: "4",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Mobile-Desktop-Chat-Sednio.png?t=2023-10-24T23%3A16%3A08.283Z",
      alt: "Mobile-Desktop-Chat",
    },
    {
      key: "5",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Auth-Navigation-With-Session.JPG?t=2023-10-24T23%3A15%3A35.831Z",
      alt: "Auth-Navigation-With-Session",
    },
    {
      key: "6",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Dashboard-PC-Sendio.png?t=2023-10-24T23%3A15%3A51.296Z",
      alt: "Dashboard-PC-Sendio",
    },
    {
      key: "7",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Group%20Creation.JPG",
      alt: "Group-Creation",
    },
    {
      key: "8",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Leaving%20Group%20GroupDisabled.JPG",
      alt: "Group-Leaving",
    },
    {
      key: "9",
      src: "https://uqeiqzeedyrqjsxnwlia.supabase.co/storage/v1/object/public/Episodes/Group%20Messaging.JPG",
      alt: "Group-Messaging",
    },
  ];
  return (
    <ScrollCarousel
      autoplay={true}
      autoplaySpeed={0.5}
      speed={5}
      onReady={() => {}}
    >
      {images.map((item: any) => (
        <div
          key={item.key}
          className='rounded-xl md:h-[600px] md:w-[1020px] h-[300px] w-[500px]'
        >
          <Image
            src={item?.src}
            alt={item?.alt}
            fill
            className='object-cover rounded-xl border-2 border-lime-500  '
          ></Image>
        </div>
      ))}
    </ScrollCarousel>
  );
};

export default ScrollCarouselComponent;
