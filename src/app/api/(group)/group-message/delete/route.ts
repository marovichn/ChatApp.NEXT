import { fetchRedis } from "@/helpers/redis";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { pusherServer } from "@/lib/pusher";
import { toPusherKey } from "@/lib/utils";
import { Message, messageValidator } from "@/lib/validations/message";
import { getServerSession } from "next-auth";

export async function DELETE(req: Request) {
  try {
    const { message, groupId }: { message: Message; groupId: string } =
      await req.json();
    const session = await getServerSession(authOptions);
    const members = groupId.split("--");

    if (!session) return new Response("Unauthorized", { status: 401 });
    const friendIds = members.filter((id: string) => id != session.user.id);
    const messageValidated = messageValidator.parse(message);

    if (!messageValidated) {
      return new Response("Invalid payload", { status: 400 });
    }

    await pusherServer.trigger(
      toPusherKey(`group:${groupId}:messages`),
      "deleting_message",
      message
    );

    // all valid, delete the message
    await db.zrem(`group:${groupId}:messages`, message);

    return new Response("OK");
  } catch (error) {
    if (error instanceof Error) {
      return new Response(error.message, { status: 500 });
    }

    return new Response("Internal Server Error", { status: 500 });
  }
}
