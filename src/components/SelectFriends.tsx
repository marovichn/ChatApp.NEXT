"use client";

import { chatHrefConstructor, cn } from "@/lib/utils";
import axios from "axios";
import { CheckCircle, PlusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import toast from "react-hot-toast";
import Button from "./ui/Button";

interface SelectFriendsProps {
  friends: User[];
  userId: string;
}

const SelectFriends: FC<SelectFriendsProps> = ({ friends, userId }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [name, setName] = useState<string>("");
  const ableToCreate = selectedIds.length >= 2;

  const router = useRouter();
  const handleSelect = async (friendId: string) => {
    if (selectedIds.includes(friendId)) {
      setSelectedIds((p) => {
        const filteredArray = p.filter((item) => item !== friendId);
        return filteredArray;
      });
    } else {
      setSelectedIds((p) => [...p, friendId]);
    }
  };

  const handleCreate = async (e: any) => {
    e.preventDefault();
    try {
      if (!name || name.trim() === "") {
        return;
      }
      const res = await axios.post("/api/create-group", {
        ids: selectedIds,
        name,
      });
      toast.success("Group Created!");
      setSelectedIds([]);
      setName("");
      router.refresh();
    } catch (error: any) {
      if (error.request.status === 408) {
        toast.error("This group already exists");
      }
      if (error.request.status === 410) {
        toast.error(
          "This group existed, but is disabled, try contacting initial creator."
        );
      }

      console.log(error);
    }
  };

  return (
    <div className='flex flex-col gap-y-5'>
      {friends.length === 0 ? (
        <p className='text-sm text-zinc-500'>
          No friend to select, try adding some.
        </p>
      ) : (
        <form
          onSubmit={(e) => handleCreate(e)}
          className='mt-2 flex flex-col gap-y-4'
        >
          <div className='mt-2 flex gap-4'>
            <input
              onChange={(e) => {
                if (
                  e.target.value.trim() === "" ||
                  e.target.value === null ||
                  e.target.value === undefined
                ) {
                  return;
                }
                setName(e.target.value);
              }}
              type='text'
              className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-lime-600 sm:text-sm sm:leading-6'
              placeholder='Workgroup...'
              required
            />
          </div>
          {friends.map((friend) => {
            const isSelected = selectedIds.includes(friend.id);

            return (
              <div
                key={friend.id}
                className='relative bg-zinc-50 border border-zinc-200 p-3 rounded-md'
              >
                <div
                  onClick={() => handleSelect(friend.id)}
                  className={cn(
                    "absolute right-0 inset-y-0 flex items-center px-5 bg-gray-300 cursor-pointer z-40 rounded-r-md transition",
                    { "bg-lime-200": isSelected }
                  )}
                >
                  <div className='flex gap-x-2 items-center justify-center cursor-pointer'>
                    {isSelected ? (
                      <CheckCircle className='h-5 w-5 text-green-700 cursor-pointer' />
                    ) : (
                      <PlusCircle className='h-5 w-5 text-gray-700 cursor-pointer' />
                    )}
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
            );
          })}
          <Button
            disabled={!ableToCreate}
            className='bg-gradient-to-r from-green-500 to-lime-300 hover:from-green-500/80 hover:to-lime-300/80'
          >
            Create
          </Button>
          {!ableToCreate && (
            <p className='flex w-full items-center justify-center'>
              Groups must have name and at least 2 members.
            </p>
          )}
        </form>
      )}
    </div>
  );
};

export default SelectFriends;
