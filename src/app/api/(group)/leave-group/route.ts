import { fetchRedis } from "@/helpers/redis";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { nanoid } from "nanoid";
import { getServerSession } from "next-auth";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { groupId } = body;
    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response("Unauthorized", { status: 401 });
    }

    const currentGroup = (await db.get(`group:${groupId}`)) as {
      name: string;
      members: string[];
      groupId: string;
      creator: string;
    };

    if (!currentGroup) {
      return new Response("Invalid Payload", { status: 401 });
    }

    if (!currentGroup.members.includes(session.user.id)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const currentUser = (await db.get(`user:${session.user.id}`)) as User;
    const timestamp = Date.now();

    const message: GroupMessage = {
      id: nanoid(),
      senderId: session.user.id,
      text: `${currentUser.name} left.`,
      infoMsg: true,
      timestamp,
    };

    if (currentGroup.members.length - 1 < 3) {
      await db.set(`group:${groupId}:disabled`, true);
      await db.srem(`user:${session.user.id}:groups`, groupId);
    } else {
      await db.zadd(`group:${groupId}:messages`, {
        score: timestamp,
        member: JSON.stringify(message),
      });
      await db.srem(`user:${session.user.id}:groups`, groupId);
    }

    return new Response("OK");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response("Invalid request payload", { status: 422 });
    }
    console.log(error);

    return new Response("Invalid request", { status: 400 });
  }
}
