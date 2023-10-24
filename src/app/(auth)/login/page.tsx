"use client";

import Button from "@/components/ui/Button";
import { FC, useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";
import Link from "next/link";
import { Icons } from "@/components/Icons";
import { AiFillGoogleCircle } from "react-icons/ai";

const Page: FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function loginWithGoogle() {
    setIsLoading(true);
    try {
      await signIn("google");
    } catch (error) {
      // display error message to user
      toast.error("Something went wrong with your login.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className='flex min-h-screen sm:items-center justify-center sm:bg-gradient-to-r sm:from-green-600 sm:to-lime-400 max-sm:bg-white'>
        <div className='w-full flex flex-col items-center max-w-md space-y-8 sm:border-2 py-12 px-4 sm:px-6 lg:px-8 rounded-xl sm:border-lime-400/60 bg-white'>
          <div className='flex flex-col items-center gap-8 '>
            <Link href='/' className='flex items-center justify-start'>
              <h1 className='text-[90px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[90px]'>
                S
              </h1>
              <Icons.Logo className='text-lime-400 mt-1' size={65}></Icons.Logo>
            </Link>
            <h2 className='mt-6 text-center text-3xl font-bold tracking-tight text-gray-900'>
              Sign in to your account
            </h2>
          </div>

          <Button
            isLoading={isLoading}
            type='button'
            className='max-w-sm mx-auto w-full flex justify-between bg-lime-500 hover:bg-green-700'
            onClick={loginWithGoogle}
          >
            {isLoading ? null : (
              <AiFillGoogleCircle
                className='mr-4'
                size={20}
              ></AiFillGoogleCircle>
            )}
            <div className='w-full flex items-center justify-center'>
              Google
            </div>
          </Button>
        </div>
      </div>
    </>
  );
};

export default Page;
