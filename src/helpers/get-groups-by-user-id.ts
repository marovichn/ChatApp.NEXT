import { fetchRedis } from "./redis";

export const getGroupsByUserId = async (userId: string) => {
  // retrieve friends for current user
  const groupIds = (await fetchRedis(
    "smembers",
    `user:${userId}:groups`
  )) as string[];

  const groups = await Promise.all(
    groupIds.map(async (groupId) => {
      const group = (await fetchRedis("get", `group:${groupId}`)) as string;
      const parsedGroup = JSON.parse(group);
      return parsedGroup;
    })
  );

  return groups;
};
