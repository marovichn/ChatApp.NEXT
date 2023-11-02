import { Icon, Icons } from "@/components/Icons";
import SignOutButton from "@/components/SignOutButton";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FC, ReactNode } from "react";
import FriendRequestSidebarOptions from "@/components/FriendRequestSidebarOptions";
import { fetchRedis } from "@/helpers/redis";
import { getFriendsByUserId } from "@/helpers/get-friends-by-user-id";
import SidebarChatList from "@/components/SidebarChatList";
import MobileChatLayout from "@/components/MobileChatLayout";
import { SidebarOption } from "@/types/typings";
import UserOptions from "@/components/UserOptions";
import SidebarGroupList from "@/components/SidebarGroupList";
import { getGroupsByUserId } from "@/helpers/get-groups-by-user-id";

interface LayoutProps {
  children: ReactNode;
}

// Done after the video and optional: add page metadata
export const metadata = {
  title: "Sendio | Dashboard",
  description: "Your dashboard",
};

const sidebarOptions: SidebarOption[] = [
  {
    id: 1,
    name: "Add friend",
    href: "/dashboard/add",
    Icon: "UserPlus",
  },
];

const Layout = async ({ children }: LayoutProps) => {
  const session = await getServerSession(authOptions);
  if (!session) notFound();

  const friends = await getFriendsByUserId(session.user.id);
  let groups = await getGroupsByUserId(session.user.id);
  if (groups === undefined) {
    groups = [];
  }

  const unseenRequestCount = (
    (await fetchRedis(
      "smembers",
      `user:${session.user.id}:incoming_friend_requests`
    )) as User[]
  ).length;

  return (
    <div className='w-full flex h-screen'>
      <div className='md:hidden'>
        <MobileChatLayout
          groups={groups}
          friends={friends}
          session={session}
          sidebarOptions={sidebarOptions}
          unseenRequestCount={unseenRequestCount}
        />
      </div>

      <div className='hidden md:flex h-full w-full max-w-xs grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 z-[55]'>
        <Link href='/dashboard' className='flex items-center justify-start'>
          <h1 className='text-[35px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[35px]'>
            S
          </h1>
          <Icons.Logo className='text-lime-400 mt-1' size={30}></Icons.Logo>
        </Link>

        {friends.length > 0 ? (
          <div className='text-xs font-semibold leading-6 text-gray-400'>
            Your chats
          </div>
        ) : (
          <div className='text-xs font-semibold leading-6 text-gray-400 -ml-2'>
            Add Some Friends
          </div>
        )}

        <nav className='flex flex-1 flex-col'>
          <ul role='list' className='flex flex-1 flex-col gap-y-7'>
            {friends.length > 0 ? (
              <li>
                <SidebarChatList
                  sessionId={session.user.id}
                  friends={friends}
                />
              </li>
            ) : (
              <p className='font-bold '>No chats currently</p>
            )}

            {groups.length > 0 ? (
              <div className='text-xs font-semibold leading-6 text-gray-400'>
                Your groups
              </div>
            ) : (
              <div className='text-xs font-semibold leading-6 text-gray-400 '>
                Create group?
              </div>
            )}
            {groups.length > 0 ? (
              <li>
                <SidebarGroupList sessionId={session.user.id} groups={groups} />
              </li>
            ) : (
              <p className='font-bold'>No groups currently</p>
            )}
            <li>
              <ul role='list' className='-mx-2 mt-2 space-y-1'>
                <UserOptions
                  initialUnseenRequestCount={unseenRequestCount}
                  sessionId={session.user.id}
                />
              </ul>
            </li>

            <li className='-mx-0 mt-auto flex items-center-px-6  items-center border-lime-300 rounded-lg border-2 -mb-5'>
              <div className='flex flex-1 items-center gap-x-4 px-6 py-3 text-sm font-semibold leading-6 text-gray-900'>
                <div className='relative h-8 w-8 bg-gray-50'>
                  <Image
                    fill
                    referrerPolicy='no-referrer'
                    className='rounded-full'
                    src={session.user.image || ""}
                    alt='Your profile picture'
                  />
                </div>

                <span className='sr-only'>Your profile</span>
                <div className='flex flex-col w-[150px]'>
                  <span aria-hidden='true'>{session.user.name}</span>
                  <span
                    className='text-xs text-zinc-400 overflow-visible flex-shrink'
                    aria-hidden='true'
                  >
                    {session.user.email?.slice(0, 26).length ===
                    session.user.email?.length
                      ? session.user.email
                      : `${session.user.email?.slice(0, 26)}...`}
                  </span>
                </div>
              </div>
            </li>
            <li className='w-full flex items-center mb-3 pb-2'>
              <SignOutButton className='h-full w-full  py-3 bg-gray-100' />
            </li>
          </ul>
        </nav>
      </div>

      <aside className='max-h-screen container pt-16 md:pt-12 w-full'>
        {children}
      </aside>
    </div>
  );
};

export default Layout;
