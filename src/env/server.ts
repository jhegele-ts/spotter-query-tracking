import z from "zod";
import { envClient, parserEnvClient } from "./client";

export const parserEnvServer = z
  .object({
    TS_SECRET_KEY: z.string().min(1),
    TS_USERNAME: z.string().min(1),
  })
  .extend(parserEnvClient.shape);

export const envServer = parserEnvServer.parse({
  ...envClient,
  TS_SECRET_KEY: process.env.TS_SECRET_KEY,
  TS_USERNAME: process.env.TS_USERNAME,
});
