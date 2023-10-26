"use client";

import CarouselDisplay from "@/components/CarouselDisplay";
import Footer from "@/components/Footer";
import { Icons } from "@/components/Icons";
import { ArrowRight } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const session = useSession();

  return (
    <main className='w-full h-full bg-gradient-to-r from-green-500/30 to-lime-300/30'>
      <nav className=' bg-white w-full flex justify-between items-center mx-auto px-8 h-20 border-b-2 border-lime-300 sticky top-0 bg-scroll bg-opacity-60 z-[70]'>
        <div className='inline-flex'>
          <Link href='/dashboard' className='flex items-center justify-start'>
            <h1 className='text-[35px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[35px]'>
              S
            </h1>
            <Icons.Logo className='text-lime-400 mt-1' size={30}></Icons.Logo>
          </Link>
        </div>
        <div className='flex-initial'>
          <div className='flex justify-end items-center relative'>
            {session?.data?.user.id ? (
              <>
                <Link
                  href='/dashboard'
                  className='w-full flex gap-x-2 mr-4 items-center font-bold p-4 py-2 bg-gradient-to-r from-lime-400 to-green-600 rounded-full text-white'
                >
                  <ArrowRight size={15} /> Dashboard
                </Link>
                <div className='block'>
                  <div className='inline relative '>
                    <div className='relative h-8 w-8 bg-gray-50'>
                      <Image
                        fill
                        referrerPolicy='no-referrer'
                        className='rounded-full'
                        src={session.data.user.image || ""}
                        alt='Your profile picture'
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className='block'>
                <div className='relative w-full flex gap-x-2  items-center font-bold p-4 py-2 bg-gradient-to-r from-lime-400 to-green-600 rounded-full text-white'>
                  <Link href='/login'>Sign in</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
      {/* Hero */}
      <div className='w-full h-full flex justify-center items-center '>
        <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full py-20 bg-white'>
          <h1 className='text-[60px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-600 md:text-[120px] mb-5'>
            Sendio
          </h1>
          <p className='text-gray-400 flex items-center justify-center px-20'>
            A Seamless Chat Experience: Real-Time Features, Friend Requests,
            In-App Notifications, and Stunning Design
          </p>
        </div>
      </div>
      <div className='w-full h-full flex justify-center items-center '>
        <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full py-20 bg-white'>
          <p className='text-gray-400 flex items-center justify-center px-20'>
            In today&apos;s fast-paced digital world, communication has evolved
            into a dynamic, real-time experience, and a chat application is at
            the forefront of this revolution. Our innovative chat app offers a
            truly immersive and user-centric experience with a plethora of
            features that redefine how we connect and interact with friends,
            family, and colleagues.
          </p>
        </div>
      </div>
      <div className='mx-5'>
        <div className='w-full h-full flex md:flex-row flex-col justify-center items-center gap-x-5'>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10 px-12'>
              Real-Time Chat:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              One of the core pillars of our chat app is real-time
              communication. Say goodbye to the frustrating delays associated
              with traditional messaging; our app ensures that messages are
              delivered instantly. Whether you&apos;re having a quick exchange
              of thoughts or engaged in a lengthy conversation, real-time
              messaging keeps your interactions seamless and engaging.
            </p>
          </div>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10 px-12'>
              Friend Requests:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Building and nurturing your social network is a breeze with our
              app. We&apos;ve integrated a robust friend request system that
              lets you effortlessly connect with people you know or would like
              to get to know. With just a few clicks, you can send and receive
              friend requests, allowing you to expand your social circle with
              ease.
            </p>
          </div>
        </div>
      </div>
      <div className='mx-5'>
        <div className='w-full h-full flex lg:flex-row flex-col justify-center items-center gap-x-5'>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10 px-12'>
              In-App <br></br> Notifications:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Our chat app understands the value of staying informed without
              being overwhelmed. We&apos;ve designed a sophisticated in-app
              notification system that keeps you up-to-date with all the latest
              developments. Whether it&apos;s a new message, a friend request,
              or an important update, you&apos;ll receive notifications that are
              seamlessly integrated into the app, ensuring you never miss a
              beat.
            </p>
          </div>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full  pb-24 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10 px-12'>
              Beautiful Design:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Aesthetics matter. Our chat app boasts a stunning and intuitive
              design that captivates users from the moment they launch the
              application. With an elegant and user-friendly interface, our
              design focuses on simplicity, making navigation a breeze for users
              of all backgrounds and tech-savviness levels. You&apos;ll find
              that our application&apos;s beautiful design doesn&apos;t just
              enhance its visual appeal but also improves functionality and
              usability.
            </p>
          </div>
        </div>
      </div>
      <div className='w-full h-full flex justify-center items-center '>
        <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full py-20 bg-white'>
          <p className='text-gray-400 flex items-center justify-center px-20'>
            Our chat app is not just a messaging tool: it&apos;s a powerful and
            enjoyable means of staying connected with the people who matter
            most. With real-time features, friend requests, in-app
            notifications, and a stunning design, we offer a superior chat
            experience that brings you closer to your friends and contacts in a
            way that&apos;s both engaging and secure. Try our chat app today and
            rediscover the joy of communication in the digital age.
          </p>
        </div>
      </div>
      <CarouselDisplay />
      <Footer />
    </main>
  );
}
