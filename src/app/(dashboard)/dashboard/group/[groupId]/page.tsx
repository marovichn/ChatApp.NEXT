import GroupActions from "@/components/GroupActions";
import GroupInput from "@/components/GroupInpt";
import GroupMessages from "@/components/GroupMessages";
import Messages from "@/components/Messages";
import { fetchRedis } from "@/helpers/redis";
import { authOptions } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { messageArrayValidator } from "@/lib/validations/message";
import DisabledGroupModal from "@/modals/DisabledGroupModal";
import NotifyGroupModal from "@/modals/NotifyGroupModal";

import { Users } from "lucide-react";
import { getServerSession } from "next-auth";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { groupId: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session) notFound();
  const groupId = params.groupId;
  const { user } = session;

  const GroupRaw = (await fetchRedis("get", `group:${groupId}`)) as string;
  const group = JSON.parse(GroupRaw);

  return { title: `Sendio | ${group?.name && group.name} Group` };
}

interface PageProps {
  params: {
    groupId: string;
  };
}

async function getGroupMessages(groupId: string) {
  try {
    const results: string[] = await fetchRedis(
      "zrange",
      `group:${groupId}:messages`,
      0,
      -1
    );

    const dbMessages = results.map((message) => JSON.parse(message) as Message);

    const reversedDbMessages = dbMessages.reverse();

    const messages = messageArrayValidator.parse(reversedDbMessages);

    return messages;
  } catch (error) {
    notFound();
  }
}

const page = async ({ params }: PageProps) => {
  const { groupId } = params;
  const session = await getServerSession(authOptions);
  if (!session) notFound();
  const { user } = session;

  const GroupRaw = (await fetchRedis("get", `group:${groupId}`)) as string;
  const group = JSON.parse(GroupRaw);

  if (!GroupRaw) {
    notFound();
  }
  const creatorRaw = (await fetchRedis(
    "get",
    `user:${group.creator}`
  )) as string;
  const creator = JSON.parse(creatorRaw);

  const acceptedRaw = (await fetchRedis(
    "get",
    `user:${session.user.id}:group:${groupId}:accepted`
  )) as string;
  const accepted = JSON.parse(acceptedRaw);
  const disabledRaw = (await fetchRedis(
    "get",
    `group:${groupId}:disabled`
  )) as string;
  const disabled = JSON.parse(disabledRaw);

  const isCreator = session.user.id == group.creator;
  const members = groupId.split("--");

  if (!members.includes(user.id)) {
    notFound();
  }

  const chatPartnersIds = members.filter((member) => member !== user.id);
  // new

  const partnersData = await Promise.all(
    chatPartnersIds.map(async (partnerId) => {
      const chatPartnerRaw = await fetchRedis("get", `user:${partnerId}`);
      return JSON.parse(chatPartnerRaw) as User;
    })
  );

  const initialMessages = await getGroupMessages(groupId);

  return (
    <div className='flex-1 justify-between flex flex-col h-full max-h-[calc(100vh-6rem)]'>
      <div className='max-md:fixed max-md:w-full max-md:z-50 max-md:left-0 max-md:top-[4rem] max-md:px-6 max-md:bg-white'>
        <div className='flex sm:items-center justify-between py-3 border-b-2 border-gray-200 overflow-x-auto'>
          <div className='relative flex items-center space-x-4 '>
            <div className='flex'>
              {partnersData.map((partner, index: number) => (
                <div key={index} className='relative w-8 sm:w-12 h-8 sm:h-12'>
                  <div
                    className={cn(`absolute w-8 sm:w-12 h-8 sm:h-12`, {
                      "left-0 z-[3]": index === 0,
                      "-left-4": index === 1,
                      hidden: index > 1,
                    })}
                  >
                    <Image
                      key={partner.image}
                      fill
                      referrerPolicy='no-referrer'
                      src={partner.image}
                      alt={`${partner.name} profile picture`}
                      className='rounded-full'
                    />
                  </div>
                </div>
              ))}
              <div
                key={partnersData[0].id}
                className='absolute w-8 sm:w-12 h-8 sm:h-12 max-sm:left-8 left-14 -z-[50]'
              >
                <div
                  className={`flex w-8 sm:w-12 h-8 sm:h-12 items-center justify-center  bg-gradient-to-r from-green-500 to-lime-300 rounded-full text-white`}
                >
                  <Users className='text-white' size={20} />
                </div>
              </div>
            </div>

            <div className='flex flex-col leading-tight'>
              <div className='text-xl flex items-center'>
                <span className='text-gray-700 mr-3 font-semibold'>
                  {group.name}
                </span>
              </div>

              <span className='text-sm text-gray-600 overflow-hidden'>
                {partnersData.slice(0, 1).map((partner) => (
                  <p key={partner.email}>You, {partner.email.slice(0,20)}...</p>
                ))}
                <p key={partnersData.length}>
                  + {(partnersData.length - 1).toString()} more
                </p>
              </span>
            </div>
          </div>
          <GroupActions groupId={groupId} isCreator={isCreator} />
        </div>
      </div>
      <GroupMessages
        groupId={groupId}
        chatPartners={partnersData}
        sessionImg={session.user.image}
        sessionId={session.user.id}
        initialMessages={initialMessages}
      />
      {!isCreator && !accepted && !disabled && (
        <NotifyGroupModal
          groupId={groupId}
          creator={creator}
          currentUserId={session.user.id}
          groupName={group.name}
        />
      )}

      {disabled && (
        <DisabledGroupModal
          groupId={groupId}
          creator={creator}
          currentUserId={session.user.id}
          groupName={group.name}
          isCreator={isCreator}
        />
      )}

      <div className='max-md:fixed max-md:w-full max-md:z-50 max-md:left-0 max-md:bottom-[0rem] max-md:px-6 max-md:bg-white pb-3'>
        <GroupInput disabled={disabled} groupId={groupId} />
      </div>
    </div>
  );
};

export default page;
