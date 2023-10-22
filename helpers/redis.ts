const upstashRedisRestUrl = process.env.UPSTASH_REDIS_REST_URL;
const authToken = process.env.UPSTASH_REDIS_REST_TOKEN;

type Command = "zrange" | "sismember" | "get" | "smembers" | "exists";

/**
 * Fetches data from a Redis database using a REST API.
 * @param command The Redis command to execute.
 * @param args Additional arguments for the command.
 * @returns The result of the Redis command.
 */
export async function fetchRedis(
  command: Command,
  ...args: (string | number)[]
) {
  // Validate environment variables
  if (!upstashRedisRestUrl || !authToken) {
    throw new Error(
      "Environment variables UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are required."
    );
  }

  const commandUrl = `${upstashRedisRestUrl}/${command}/${args.join("/")}`;

  try {
    const response = await fetch(commandUrl, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Error executing Redis command: ${response.statusText}`);
    }

    const data = await response.json();
    return data.result;
  } catch (error:any) {
    // Add more specific error handling here
    console.log(error)
    throw new Error(`Failed to fetch data from Redis: ${error.message}`);
  }
}
