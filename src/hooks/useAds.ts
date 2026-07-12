"use client";

import { useAuth } from "@/contexts/AuthContext";

export function useAds() {
  const { user } = useAuth();

  // Currently, Google AdSense is shown to ALL users.
  // This includes Guests, Free, Trial, Paid, and Admin users.
  // If you want to change this later (e.g. hide for paid users),
  // you can check `user?.plan` here.
  const shouldShowAds = true;

  return { shouldShowAds };
}
