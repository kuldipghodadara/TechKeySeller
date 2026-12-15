"use client";

import { useAuth } from "@/contexts/AuthContext";
import { usePathname } from "next/navigation";

export function useAds() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Define allowed paths for ads
  const allowedPaths = ["/", "/meesho", "/flipkart", "/amazon", "/blog"];
  
  // Show ads only on allowed paths or any blog post
  const shouldShowAds = pathname ? (allowedPaths.includes(pathname) || pathname.startsWith("/blog/")) : false;

  return { shouldShowAds };
}
