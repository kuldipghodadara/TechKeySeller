"use client";

import { useAuth } from "@/contexts/AuthContext";
import { usePathname } from "next/navigation";

export function useAds() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Define allowed paths for ads
  const allowedPaths = ["/", "/meesho", "/flipkart", "/amazon"];
  
  // Show ads only on allowed paths
  const shouldShowAds = pathname ? allowedPaths.includes(pathname) : false;

  return { shouldShowAds };
}
