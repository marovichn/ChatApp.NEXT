import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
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

    currentGroup.members.forEach(async (memberId) => {
      await db.srem(`user:${memberId}:groups`, groupId);
      await db.del(`user:${memberId}:group:${groupId}:accepted`);
      await db.del(`user:${memberId}:group:${groupId}:deleted_by_creator`);
    });
    await db.del(`group:${groupId}`);

    return new Response("OK");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response("Invalid request payload", { status: 422 });
    }
    console.log(error);

    return new Response("Invalid request", { status: 400 });
  }
}
