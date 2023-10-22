import { UserButton, auth } from "@clerk/nextjs";
import { ArrowRight, Send } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const { userId } = auth();

  return (
    <main className='w-full h-full'>
      <nav className=' bg-white w-full flex justify-between items-center mx-auto px-8 h-20 border-b-2 border-lime-300 sticky top-0 bg-scroll bg-opacity-60'>
        <div className='inline-flex'>
          <Link href='/'>
            <Send className='text-lime-500' size={40}></Send>
          </Link>
        </div>
        <div className='flex-initial'>
          <div className='flex justify-end items-center relative'>
            {userId ? (
              <>
                <Link
                  href='/dashboard'
                  className='w-full flex gap-x-2 mr-4 items-center font-bold p-4 py-2 bg-gradient-to-r from-lime-400 to-green-600 rounded-full text-white'
                >
                  <ArrowRight size={15} /> Dashboard
                </Link>
                <div className='block'>
                  <div className='inline relative '>
                    <UserButton afterSignOutUrl='/' />
                  </div>
                </div>
              </>
            ) : (
              <div className='block'>
                <div className='relative w-full flex gap-x-2  items-center font-bold p-4 py-2 bg-gradient-to-r from-lime-400 to-green-600 rounded-full text-white'>
                  <Link href='/sign-in'>Sign in</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
      {/* Hero */}
      <div className='w-full h-full flex justify-center items-center '>
        <div className='flex flex-col justify-center items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-[50vh] bg-white'>
          <h1 className='text-[90px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-600 md:text-[120px]'>
            Sendio
          </h1>
          <p className='text-gray-400 flex items-center justify-center px-20'>
            A Seamless Chat Experience: Real-Time Features, Friend Requests,
            In-App Notifications, and Stunning Design
          </p>
        </div>
      </div>
      <div className='w-full h-full flex justify-center items-center '>
        <div className='flex flex-col justify-center items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-[50vh] bg-white'>
          <p className='text-gray-400 flex items-center justify-center px-20'>
            In today's fast-paced digital world, communication has evolved into
            a dynamic, real-time experience, and a chat application is at the
            forefront of this revolution. Our innovative chat app offers a truly
            immersive and user-centric experience with a plethora of features
            that redefine how we connect and interact with friends, family, and
            colleagues.
          </p>
        </div>
      </div>
      <div className='mx-5'>
        <div className='w-full h-full flex md:flex-row flex-col justify-center items-center gap-x-5'>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10'>
              Real-Time Chat:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              One of the core pillars of our chat app is real-time
              communication. Say goodbye to the frustrating delays associated
              with traditional messaging; our app ensures that messages are
              delivered instantly. Whether you're having a quick exchange of
              thoughts or engaged in a lengthy conversation, real-time messaging
              keeps your interactions seamless and engaging.
            </p>
          </div>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10'>
              Friend Requests:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Building and nurturing your social network is a breeze with our
              app. We've integrated a robust friend request system that lets you
              effortlessly connect with people you know or would like to get to
              know. With just a few clicks, you can send and receive friend
              requests, allowing you to expand your social circle with ease.
            </p>
          </div>
        </div>
      </div>
      <div className='mx-5'>
        <div className='w-full h-full flex md:flex-row flex-col justify-center items-center gap-x-5'>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full pb-10 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10'>
              In-App <br></br> Notifications:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Our chat app understands the value of staying informed without
              being overwhelmed. We've designed a sophisticated in-app
              notification system that keeps you up-to-date with all the latest
              developments. Whether it's a new message, a friend request, or an
              important update, you'll receive notifications that are seamlessly
              integrated into the app, ensuring you never miss a beat.
            </p>
          </div>
          <div className='flex flex-col justify-start items-center m-5 border-2 border-lime-300 rounded-xl py-auto w-full h-full  pb-24 bg-white'>
            <h1 className='text-[30px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-300 md:text-[50px] my-10'>
              Beautiful Design:
            </h1>
            <p className='text-gray-400 flex items-center justify-center px-20'>
              Aesthetics matter. Our chat app boasts a stunning and intuitive
              design that captivates users from the moment they launch the
              application. With an elegant and user-friendly interface, our
              design focuses on simplicity, making navigation a breeze for users
              of all backgrounds and tech-savviness levels. You'll find that our
              application's beautiful design doesn't just enhance its visual
              appeal but also improves functionality and usability.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
