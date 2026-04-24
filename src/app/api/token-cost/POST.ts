import { type NextRequest, NextResponse } from "next/server";
import {
  schemaApiRequestTokenCostPost,
  type ApiResponseTokenCostPost,
} from "./schema";
import { encode } from "gpt-tokenizer";

export const POST = async (
  request: NextRequest,
): Promise<NextResponse<ApiResponseTokenCostPost>> => {
  const payload = await request.json();
  const { data, error } = schemaApiRequestTokenCostPost.safeParse(payload);

  if (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: error.message });
  }

  // use OpenAI's token cost estimator
  const cost = encode(data.query).length;

  return NextResponse.json({ success: true, data: { cost } });
};
