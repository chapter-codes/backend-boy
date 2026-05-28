import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { createClient } from "redis";
import type { RateLimitOptions } from "../types/rateLimit.js";

const client = await createClient()
  .on("error", (err) => console.log("Redis Client Error", err))
  .connect();

await client.set("key", "value");
const value = await client.get("key");
client.destroy();

console.log("Redis value:", value);

export const customRateLimit = ({
  windowMs,
  limit,
  message,
}: RateLimitOptions) =>
  rateLimit({
    windowMs: windowMs || 15 * 60 * 1000, // 15 minutes
    limit: limit || 2,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    ipv6Subnet: 56,
    statusCode: 429,
    message: JSON.stringify({
      error: "Too many requests, please try again after 15 minutes.",
    }),
  });
