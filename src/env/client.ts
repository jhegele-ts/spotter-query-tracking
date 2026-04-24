import z from "zod";

export const parserEnvClient = z.object({
  NEXT_PUBLIC_TS_HOST: z.url().min(1),
  NEXT_PUBLIC_MODEL_ID: z.string().min(1),
});

export const envClient = parserEnvClient.parse({
  NEXT_PUBLIC_TS_HOST: process.env.NEXT_PUBLIC_TS_HOST,
  NEXT_PUBLIC_MODEL_ID: process.env.NEXT_PUBLIC_MODEL_ID,
});
