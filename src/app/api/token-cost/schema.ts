import z from "zod";

export const schemaApiRequestTokenCostPost = z.object({
  query: z.string().min(1),
});

export type ApiRequestTokenCostPost = z.output<
  typeof schemaApiRequestTokenCostPost
>;

export type ApiResponseTokenCostPost = ApiResponse<{ cost: number }>;
