import Friends from "@/components/Friends";
import { getFriendsByUserId } from "@/helpers/get-friends-by-user-id";

import { authOptions } from "@/lib/auth";

import {MinusCircle } from "lucide-react";
import { getServerSession } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const page = async ({}) => {
  const session = await getServerSession(authOptions);
  if (!session) notFound();

  const friends = await getFriendsByUserId(session.user.id);


  return (
    <div className='container py-12'>
      <h1 className='font-bold text-5xl mb-8'>Your friends</h1>
      <Friends userId={session.user.id} friends={friends} />
    </div>
  );
};

export default page;
