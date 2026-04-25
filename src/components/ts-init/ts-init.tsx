"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AuthType,
  init,
  type CustomisationsInterface,
} from "@thoughtspot/visual-embed-sdk/react";
import { envClient } from "@/env/client";
import type { ApiResponseAuthTokenGet } from "@/app/api/auth/token/schema";
import { useConfigStore } from "@/stores/config";

/**
 * Generic initialization component for ThoughtSpot
 *
 * Only initialize once per "page session" (i.e. we want to initialize
 * ThoughtSpot when each new page loads but never more than one time)
 */

export interface TsInitProps {
  children?: React.ReactNode;
}

export const TsInit = ({ children }: TsInitProps) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const disableSpotter = useConfigStore((state) => state.disableSpotter);

  // Make a simple GET call to our API endpoint to fetch a token.
  // NOTE: this is not secure, do not use this approach in a
  // production application. Please see ThoughtSpot's Developer
  // documentation for details on how to securely implement
  // Trusted Authentication.
  const getAuthToken = useCallback(async () => {
    const url = `/api/auth/token`;
    const reqToken = await fetch(url);
    if (!reqToken.ok) {
      alert(`[${reqToken.status}]: ${reqToken.statusText}`);
    }
    const dataToken = (await reqToken.json()) as ApiResponseAuthTokenGet;
    if (!dataToken.success) {
      alert(`Auth error: ${dataToken.error}`);
      throw new Error(`Auth error: ${dataToken.error}`);
    }
    return dataToken.data.token;
  }, []);

  const initialize = useCallback(() => {
    let customizations: CustomisationsInterface | undefined;
    // If Spotter is disabled, hide the entire query entry UI
    if (disableSpotter)
      customizations = {
        style: {
          customCSS: {
            rules_UNSTABLE: {
              "[data-testid='chat-input-container-id']": {
                display: "none",
              },
            },
          },
        },
      };
    init({
      thoughtSpotHost: envClient.NEXT_PUBLIC_TS_HOST,
      authType: AuthType.TrustedAuthTokenCookieless,
      getAuthToken,
      customizations,
    });
  }, [getAuthToken, disableSpotter]);

  useEffect(() => {
    initialize();
    setIsInitialized(true);
  }, [initialize]);

  if (!isInitialized) return null;

  return children;
};
