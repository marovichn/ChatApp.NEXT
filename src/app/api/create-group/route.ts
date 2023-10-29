import { fetchRedis } from "@/helpers/redis";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { ids: idsToAdd, name } = body;
    console.log(idsToAdd, name)

    idsToAdd.forEach((id: string) => {
      const check = async () => {
        const idToAdd = (await fetchRedis("get", `user:email:${id}`)) as string;
        if (!idToAdd) {
          return new Response("This person does not exist.", { status: 400 });
        }
      };
      check();
    });

    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response("Unauthorized", { status: 401 });
    }

    if (idsToAdd.includes(session.user.id)) {
      return new Response("You cannot add yourself as a friend", {
        status: 400,
      });
    }

    /*  if (groupExist) {
      return new Response("Already added this user", { status: 400 });
    } */

    const groupId = [idsToAdd, session.user.id].join("--");

    const groupExists = await db.get(`group:${groupId}`)

    if(groupExists){
      return new Response("This group already exists!", { status: 408 });
    }

    await db.sadd(`group:${groupId}:members`, session.user.id);
    await db.sadd(`user:${session.user.id}:groups`, groupId);

    idsToAdd.forEach(async (id: string) => {
      await db.sadd(`group:${groupId}:members`, id);
      await db.sadd(`user:${id}:groups`, groupId);
    });
    await db.set(`group:${groupId}`, { name: name, idsToAdd });

    return new Response("OK");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response("Invalid request payload", { status: 422 });
    }
    console.log(error)

    return new Response("Invalid request", { status: 400 });
  }
}
