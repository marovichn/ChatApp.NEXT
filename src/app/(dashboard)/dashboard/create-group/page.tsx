import CreateGroupInput from "@/components/CreateGroupInput";
import { getFriendsByUserId } from "@/helpers/get-friends-by-user-id";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

const page = async () => {
  const session = await getServerSession(authOptions);
  if (!session) notFound();

  const friends = await getFriendsByUserId(session.user.id);
  return (
    <div className='container py-12 -mt-5'>
      <h1 className='font-bold text-5xl mb-14 '>Create Group</h1>
      <CreateGroupInput friends={friends} userId={session.user.id} />
    </div>
  );
};

export default page;
