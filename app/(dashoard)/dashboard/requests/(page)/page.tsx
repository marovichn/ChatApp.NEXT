import { fetchRedis } from "@helpers/redis";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";
import FriendRequests from "@components/FriendRequests";
import { auth } from "@clerk/nextjs";

const page = async ({}) => {
  const { userId } = auth();

  if (!userId) notFound();

  //ids of users that sent request
  const incomingSenderIds = (await fetchRedis(
    "smembers",
    `user:${userId}:incoming_friend_requests`
  )) as string[];

  const requestsEmails = await Promise.all(
    incomingSenderIds.map(async (senderId) => {
      const senderRes = (await fetchRedis("get", `user:${senderId}`)) as string;
      const sender = JSON.parse(senderRes) as User;

      return {
        senderId,
        senderEmail: sender.email,
      };
    })
  );

  return (
    <main className='py-10 w-full h-full px-10'>
      <h1 className='font-bold text-5xl mb-20 min-[0px]:max-md:mt-8'>
        {requestsEmails.length === 0
          ? "You don't have any requests."
          : "Friend Requests"}
      </h1>
      <div className='flex flex-col gap-4'>
        <FriendRequests
          incomingFriendRequests={requestsEmails}
          sessionId={userId}
        />
      </div>
    </main>
  );
};

export default page;
