import { fetchRedis } from "@/helpers/redis";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { pusherServer } from "@/lib/pusher";
import { toPusherKey } from "@/lib/utils";
import { Message, messageValidator } from "@/lib/validations/message";
import { nanoid } from "nanoid";
import { getServerSession } from "next-auth";

export async function DELETE(req: Request) {
  try {
    const { message, chatId }: { message: Message; chatId: string } =
      await req.json();
    const session = await getServerSession(authOptions);
    const [userId1, userId2] = chatId.split("--");

    if (!session) return new Response("Unauthorized", { status: 401 });
    const friendId = session.user.id === userId1 ? userId2 : userId1;
    const messageValidated = messageValidator.parse(message);

    const rawSender = (await fetchRedis(
      "get",
      `user:${session.user.id}`
    )) as string;
    const sender = JSON.parse(rawSender) as User;

    if (!messageValidated) {
      return new Response("Invalid payload", { status: 400 });
    }
    await pusherServer.trigger(
      toPusherKey(`chat:${chatId}`),
      "incoming-message",
      message
    );

    await pusherServer.trigger(
      toPusherKey(`user:${friendId}:chats`),
      "new_message",
      {
        ...message,
        senderImg: sender.image,
        senderName: sender.name,
      }
    );

    // all valid, send the message
    await db.zrem(`chat:${chatId}:messages`, message);

    return new Response("OK");
  } catch (error) {
    if (error instanceof Error) {
      return new Response(error.message, { status: 500 });
    }

    return new Response("Internal Server Error", { status: 500 });
  }
}
