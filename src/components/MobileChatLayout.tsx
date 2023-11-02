"use client";

import { Transition, Dialog } from "@headlessui/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, Fragment, useEffect, useState } from "react";
import { Icon, Icons } from "./Icons";
import { Session } from "next-auth";
import Button from "./ui/Button";
import SidebarChatList from "./SidebarChatList";
import SignOutButton from "./SignOutButton";
import UserOptions from "./UserOptions";
import { usePathname } from "next/navigation";
import SidebarGroupList from "./SidebarGroupList";

interface MobileChatLayoutProps {
  friends: User[];
  sidebarOptions: SidebarOption[];
  unseenRequestCount: number;
  session: Session;
  groups: {
    name: string;
    members: string[];
    groupId: string;
    creator: string;
  }[];
}

interface SidebarOption {
  id: number;
  name: string;
  href: string;
  Icon: Icon;
}

const MobileChatLayout: FC<MobileChatLayoutProps> = ({
  friends,
  groups,
  sidebarOptions,
  session,
  unseenRequestCount,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className='fixed z-[55] bg-zinc-50 border-b border-zinc-200 top-0 inset-x-0 py-2 px-4 '>
      <div className='w-full flex justify-between items-center '>
        <Link href='/dashboard' className='ml-2'>
          <div className='flex items-center justify-start'>
            <h1 className='text-[35px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[35px]'>
              S
            </h1>
            <Icons.Logo
              className='text-lime-400 mt-[2px]'
              size={30}
            ></Icons.Logo>
          </div>
        </Link>
        <Button
          onClick={() => setOpen(true)}
          className='gap-4 bg-lime-500 hover:bg-lime-600 transition'
        >
          Menu <Menu className='h-6 w-6' />
        </Button>
      </div>
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as='div'
          className='relative z-[60] overflow-y-auto'
          onClose={setOpen}
        >
          <div className='fixed inset-0 overflow-y-auto' />

          <div className='fixed inset-0 overflow-y-auto'>
            <div className='absolute inset-0 overflow-y-auto'>
              <div className='pointer-events-none fixed inset-y-0 left-0 flex max-w-full pr-10'>
                <Transition.Child
                  as={Fragment}
                  enter='transform transition ease-in-out duration-500 sm:duration-700'
                  enterFrom='-translate-x-full'
                  enterTo='translate-x-0'
                  leave='transform transition ease-in-out duration-500 sm:duration-700'
                  leaveFrom='translate-x-0'
                  leaveTo='-translate-x-full'
                >
                  <Dialog.Panel className='pointer-events-auto w-screen max-w-md overflow-y-auto'>
                    <div className='flex h-full flex-col overflow-y-auto bg-white py-6 shadow-xl'>
                      <div className='px-4 sm:px-6'>
                        <div className='flex items-start justify-between'>
                          <Dialog.Title className='text-base font-semibold leading-6 text-gray-900'>
                            <Link
                              href='/dashboard'
                              className='flex items-center justify-start'
                            >
                              <h1 className='text-[35px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[35px] pb-2'>
                                S
                              </h1>
                              <Icons.Logo
                                className='text-lime-400 mt-1 pb-2'
                                size={35}
                              ></Icons.Logo>
                            </Link>
                          </Dialog.Title>
                          <div className='ml-3 flex h-7 items-center'>
                            <button
                              type='button'
                              className='rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-nonetransition'
                              onClick={() => setOpen(false)}
                            >
                              <span className='sr-only'>Close panel</span>
                              <X className='h-6 w-6' aria-hidden='true' />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className='relative mt-6 flex-1 px-4 sm:px-6'>
                        {/* Content */}
                        <div className='pl-3 pr-10 flex h-full w-full flex-col gap-y-5 overflow-y-auto'>
                          {friends.length > 0 ? (
                            <div className='text-xs font-semibold leading-6 text-gray-400 '>
                              Your chats
                            </div>
                          ) : (
                            <div className='text-xs font-semibold leading-6 text-gray-400 '>
                              Add some friends
                            </div>
                          )}
                          <nav className='flex flex-1 flex-col'>
                            <ul
                              role='list'
                              className='flex flex-1 flex-col gap-y-7'
                            >
                              {friends.length > 0 ? (
                                <li>
                                  <SidebarChatList
                                    sessionId={session.user.id}
                                    friends={friends}
                                  />
                                </li>
                              ) : (
                                <p className='font-bold'>No chats currently</p>
                              )}

                              {groups.length > 0 ? (
                                <div className='text-xs font-semibold leading-6 text-gray-400'>
                                  Your groups
                                </div>
                              ) : (
                                <div className='text-xs font-semibold leading-6 text-gray-400'>
                                  Create group?
                                </div>
                              )}
                              {groups.length > 0 ? (
                                <li>
                                  <SidebarGroupList
                                    sessionId={session.user.id}
                                    groups={groups}
                                  />
                                </li>
                              ) : (
                                <p className='font-bold'>No groups currently</p>
                              )}
                              <UserOptions
                                initialUnseenRequestCount={unseenRequestCount}
                                sessionId={session.user.id}
                              />

                              <li className='-px-6 mt-auto flex items-center border-lime-300 rounded-lg border-2 -mb-5'>
                                <div className='flex flex-1 items-center gap-x-4 px-6 py-3 text-sm font-semibold leading-6 text-gray-900'>
                                  <div className='relative h-8 w-8 bg-gray-50 rounded-full'>
                                    <Image
                                      fill
                                      referrerPolicy='no-referrer'
                                      className='rounded-full flex flex-1'
                                      src={session.user.image || ""}
                                      alt='Your profile picture'
                                    />
                                  </div>

                                  <span className='sr-only'>Your profile</span>
                                  <div className='flex flex-col w-[100px] '>
                                    <span aria-hidden='true' className="min-[340px]:block hidden">
                                      {session.user.name}
                                    </span>
                                    <span aria-hidden='true' className="max-[340px]:block hidden">
                                      {session.user.name?.slice(0,6)}...
                                    </span>
                                    <span
                                      className='text-xs text-zinc-400 overflow-visible flex-shrink max-[340px]:hidden'
                                      aria-hidden='true'
                                    >
                                      {session.user.email?.slice(0, 21)
                                        .length === session.user.email?.length
                                        ? session.user.email
                                        : `${session.user.email?.slice(
                                            0,
                                            21
                                          )}...`}
                                    </span>
                                    <span
                                      className='text-xs text-zinc-400 overflow-visible flex-shrink max-[340px]:block hidden'
                                      aria-hidden='true'
                                    >
                                      {session.user.email?.slice(0, 6)
                                        .length === session.user.email?.length
                                        ? session.user.email
                                        : `${session.user.email?.slice(
                                            0,
                                            6
                                          )}...`}
                                    </span>
                                  </div>
                                </div>
                              </li>
                              <li className='w-full flex items-center pb-2'>
                                <SignOutButton className='h-full w-full  py-3 bg-gray-100' />
                              </li>
                            </ul>
                          </nav>
                        </div>

                        {/* content end */}
                      </div>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  );
};

export default MobileChatLayout;
