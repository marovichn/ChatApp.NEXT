const upstashRedisRestUrl = "https://suitable-boa-46655.upstash.io";

type Command = 'zrange' | 'sismember' | 'get' | 'smembers' | "set"

export async function fetchRedis(
  command: Command,
  ...args: (string | number)[]
) {
  const commandUrl = `${upstashRedisRestUrl}/${command}/${args.join('/')}`

  const response = await fetch(commandUrl, {
    headers: {
      Authorization: `Bearer AbY_AAIjcDEwYTBkNjQyOTJiYzc0ZDQwOWU2NGZiM2FhODQyNGJiYnAxMA`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Error executing Redis command: ${response.statusText}`)
  }

  const data = await response.json()
  return data.result
}
