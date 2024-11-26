import { Redis } from "@upstash/redis";

export const db = new Redis({
  url: "https://suitable-boa-46655.upstash.io",
  token: "AbY_AAIjcDEwYTBkNjQyOTJiYzc0ZDQwOWU2NGZiM2FhODQyNGJiYnAxMA",
});
