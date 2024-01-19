import { Redis } from "@upstash/redis";

export const db = new Redis({
  url: "https://sharp-swan-48797.upstash.io",
  token:
    "Ab6dASQgMDk3ZjJkYmUtOTkyOS00MzA5LWIxMTUtMWQyZDkzOTZlNGQ1ZDY2OWQwOGJhZGE0NGVmYzhhMTBlNmVhNzRiOWRhZmM=",
});
