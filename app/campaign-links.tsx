"use client";

import { createContext, Suspense, useContext, useEffect, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { APP_URL, PLAY_STORE_URL } from "./site-config";

const Campaign = createContext("");
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

function ReadCampaign({ onArrival }: { onArrival: (campaign: string) => void }) {
  const query = useSearchParams();
  useEffect(() => {
    const campaign = new URLSearchParams();
    for (const key of campaignKeys) {
      const value = query.get(key)?.trim();
      if (value) campaign.set(key, value);
    }
    if (campaign.has("utm_source")) onArrival(campaign.toString());
  }, [onArrival, query]);
  return null;
}

export function CampaignLinks({ children }: { children: ReactNode }) {
  // Keep the arrival tags while the visitor browses this site within the same tab.
  const [campaign, setCampaign] = useState("");
  return (
    <Campaign.Provider value={campaign}>
      <Suspense fallback={null}><ReadCampaign onArrival={setCampaign} /></Suspense>
      {children}
    </Campaign.Provider>
  );
}

export function InstallLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const campaign = useContext(Campaign);
  if (!campaign || (href !== PLAY_STORE_URL && href !== APP_URL)) return <a href={href} {...props} />;

  const destination = new URL(href);
  for (const [key, value] of new URLSearchParams(campaign)) destination.searchParams.set(key, value);
  if (href === PLAY_STORE_URL) destination.searchParams.set("referrer", campaign);
  return <a href={destination.href} {...props} />;
}
