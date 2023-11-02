"use client";

import axios from "axios";
import { ArrowRightFromLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DisabledGroupModal({
  creator,
  groupName,
  currentUserId,
  groupId,
  isCreator,
}: {
  creator: User;
  groupName: string;
  currentUserId: string;
  groupId: string;
  isCreator: boolean;
}) {
  const router = useRouter();
  let [isOpen, setIsOpen] = useState(true);
  let [mount, setMount] = useState(false);
  useEffect(() => {
    setMount(true);
  }, []);
  if (!mount) {
    return <></>;
  }

  async function closeModal() {
    //set accepted true
    setIsOpen(false);
  }

  async function handleDeleteForMe() {
    //set accepted true
    setIsOpen(false);
    await axios.post("/api/delete-group-for-me", { groupId });
    router.push("/dashboard");
  }

  async function handleDeleteForEveryone() {
    //set accepted true
    setIsOpen(false);
    await axios.post("/api/delete-group-for-everyone", { groupId });
    router.push("/dashboard");
  }

  return (
    <div>
      {isOpen && (
        <div className='fixed inset-0 flex items-center justify-center'>
          <div
            className='fixed inset-0 bg-black bg-opacity-25 z-10'
            onClick={closeModal}
          ></div>
          <div className='fixed inset-0 flex items-center justify-center z-[15] md:left-[320px]'>
            <div className='flex min-h-full items-center justify-center p-4 text-center'>
              <div className='w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl'>
                <h3 className='text-lg font-medium leading-6 text-gray-900 mb-2'>
                  <span className='font-bold'>Group disabled.</span>
                </h3>
                <p className='text-sm text-gray-500'>
                  Group is disabled because groups can not have less than 3
                  members.
                  <p>
                    Somebody probably rejected invite to this group and left.
                  </p>
                  <p>You can still see messages or delete this group.</p>
                  {isCreator && (
                    <h1 className='font-extrabold mt-5'>
                      You are creator of this disabled group. We suggest
                      deleteing it, and if needed creating it again.
                      <p>Consult with all the members first.</p>
                    </h1>
                  )}
                </p>
                <div className='mt-4'>
                  {!isCreator && (
                    <button
                      className='inline-flex mr-3 justify-center rounded-md border border-transparent bg-lime-100 px-4 py-2 text-sm font-medium text-lime-900 hover:bg-lime-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2'
                      onClick={closeModal}
                    >
                      OK
                    </button>
                  )}
                  {!isCreator && (
                    <button
                      className='inline-flex justify-center items-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2'
                      onClick={handleDeleteForMe}
                    >
                      Delete <ArrowRightFromLine className='ml-2' size={18} />
                    </button>
                  )}
                  {isCreator && (
                    <button
                      className='inline-flex justify-center items-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2'
                      onClick={handleDeleteForEveryone}
                    >
                      Delete for everyone{" "}
                      <ArrowRightFromLine className='ml-2' size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
