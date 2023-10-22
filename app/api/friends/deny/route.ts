import { auth } from "@clerk/nextjs";
import { fetchRedis } from "@helpers/redis";
import { db } from "@lib/db";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id: idToDeny } = z.object({ id: z.string() }).parse(body);
    const { userId } = auth();

    if (!userId) {
      return new Response("Unauthorized", { status: 401 });
    }

    const hasFriendRequest = await fetchRedis(
      "sismember",
      `user:${userId}:incoming_friend_requests`,
      idToDeny
    );

    if (!hasFriendRequest) {
      return new Response("This request is invalid", { status: 400 });
    }

    await db.srem(`user:${userId}:incoming_friend_requests`, idToDeny);

    return new Response("Success", { status: 200 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return new Response("Invalid request payload", { status: 422 });
    }

    return new Response("Invalid request", { status: 400 });
  }
}
