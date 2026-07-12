"use client";

import Script from 'next/script';
import { useAds } from '@/hooks/useAds';

export default function AdScriptManager() {
  const { shouldShowAds } = useAds();

  const isDev = process.env.NODE_ENV === 'development';

  if (!shouldShowAds || isDev) return null;

  return (
    <Script
      id="google-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
