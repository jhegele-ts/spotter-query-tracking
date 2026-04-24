"use client";

import {
  type MessagePayload,
  SpotterEmbed,
} from "@thoughtspot/visual-embed-sdk/react";
import styles from "./page.module.css";
import { envClient } from "@/env/client";
import { useState } from "react";
import type {
  ApiRequestTokenCostPost,
  ApiResponseTokenCostPost,
} from "./api/token-cost/schema";

const PageHome = () => {
  const [queryCount, setQueryCount] = useState(0);
  const [sessionTokens, setSessionTokens] = useState(0);

  const updateTokens = async (query: string) => {
    const url = "/api/token-cost";
    const body: ApiRequestTokenCostPost = {
      query,
    };
    const reqTokenCost = await fetch(url, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "content-type": "application/json",
      },
    });
    const dataTokenCost =
      (await reqTokenCost.json()) as ApiResponseTokenCostPost;
    if (!dataTokenCost.success)
      throw new Error("Unable to calculate token cost");
    setSessionTokens((prev) => prev + dataTokenCost.data.cost);
  };

  const handleSpotterQueryTriggered = (payload: MessagePayload) => {
    updateTokens(payload.data.prompt);
    setQueryCount((prev) => prev + 1);
  };

  const handleSpotterData = (payload: MessagePayload) => {
    // This event is not currently firing so this is just
    // a placeholder
    console.log(payload);
  };

  return (
    <main className={styles.root}>
      <section className={styles.spotter}>
        <SpotterEmbed
          worksheetId={envClient.NEXT_PUBLIC_MODEL_ID}
          onALL={(payload) => console.log("all: ", payload)}
          onSpotterQueryTriggered={handleSpotterQueryTriggered}
          onSpotterData={handleSpotterData}
        />
      </section>
      <aside className={styles.sidebar}>
        <span className={styles.heading}>Spotter Query Count</span>
        <span className={styles.queryCount}>{queryCount}</span>
        <span className={styles.heading}>Tokens This Session</span>
        <span className={styles.queryCount}>{sessionTokens}</span>
      </aside>
    </main>
  );
};

export default PageHome;
