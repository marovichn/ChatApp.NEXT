"use client";

import { chatHrefConstructor } from "@/lib/utils";
import axios from "axios";
import { MinusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC } from "react";
import toast from "react-hot-toast";

interface FriendsProps {
  friends: User[];
  userId: string;
}

const Friends: FC<FriendsProps> = ({ friends, userId }) => {
  const router = useRouter();
  const handleRemove = async (friendId: string) => {
    try {
      await axios.post("/api/friends/remove", { id: friendId });

      router.refresh();
      toast.success("Friend removed!")
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='flex flex-col gap-y-5'>
      {friends.length === 0 ? (
        <p className='text-sm text-zinc-500'>No friends, yet...</p>
      ) : (
        friends.map((friend) => (
          <div
            key={friend.id}
            className='relative bg-zinc-50 border border-zinc-200 p-3 rounded-md'
          >
            <div
              onClick={() => handleRemove(friend.id)}
              className='absolute right-0 inset-y-0 flex items-center px-5 bg-red-300 cursor-pointer z-40 rounded-r-md'
            >
              <div className='flex gap-x-2 items-center justify-center cursor-pointer'>
                <span className='text-white mr-2 font-bold cursor-pointer'>
                  Remove{" "}
                </span>
                <MinusCircle className='h-5 w-5 text-white cursor-pointer' />
              </div>
            </div>

            <div className='relative sm:flex'>
              <div className='mb-4 flex-shrink-0 sm:mb-0 sm:mr-4 '>
                <div className='relative h-6 w-6'>
                  <Image
                    referrerPolicy='no-referrer'
                    className='rounded-full'
                    alt={`${friend.name} profile picture`}
                    src={friend.image}
                    fill
                  />
                </div>
              </div>

              <div>
                <Link
                  href={`/dashboard/chat/${chatHrefConstructor(
                    userId,
                    friend.id
                  )}`}
                  className='text-lg font-semibold hover:text-gray-400'
                >
                  {friend.name}
                </Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Friends;
