import { Redis } from "@upstash/redis";

export const db = new Redis({
  url: "https://special-dodo-35179.upstash.io",
  token:
    "AYlrASQgNWFhYjNhNWQtMDgzYy00ZThmLWEzNWUtYWI1ODNkNTdlNTIyZDA1M2Y2NDRlYjE4NGVkYWIzYTU4NjU3MDg5Yjk5ZTc=",
});
