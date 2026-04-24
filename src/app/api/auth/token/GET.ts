import { envServer } from "@/env/server";
import type {
  GetFullAccessTokenRequest,
  GetTokenResponse,
} from "@thoughtspot/rest-api-sdk";
import { NextResponse } from "next/server";

/**
 * THIS API ENDPOINT IS FOR ILLUSTRATIVE PURPOSES ONLY!
 *
 * This authentication method is not secure for production and
 * should not be used in your codebase.
 */

export const GET = async (): Promise<
  NextResponse<ApiResponse<GetTokenResponse>>
> => {
  const url = new URL(
    "/api/rest/2.0/auth/token/full",
    envServer.NEXT_PUBLIC_TS_HOST,
  );
  const body: GetFullAccessTokenRequest = {
    username: envServer.TS_USERNAME,
    secret_key: envServer.TS_SECRET_KEY,
    validity_time_in_sec: 7200,
  };
  const reqToken = await fetch(url, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
    },
  });

  if (!reqToken.ok) {
    return NextResponse.json(
      {
        success: false,
        error: "ThoughtSpot authentication failed",
      },
      { status: 500 },
    );
  }

  const dataToken = (await reqToken.json()) as GetTokenResponse;
  return NextResponse.json({ success: true, data: dataToken });
};
