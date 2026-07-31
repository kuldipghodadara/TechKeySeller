"use client";

import { useEffect, useRef } from 'react';
import { useAds } from '@/hooks/useAds';

interface AdProps {
  adSlot: string;
  adFormat?: string;
  className?: string;
  responsive?: boolean;
}

export default function AdInContent({ adSlot, adFormat = "fluid", className = "", responsive = true }: AdProps) {
  const { shouldShowAds } = useAds();
  const adLoaded = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isDev = process.env.NODE_ENV === 'development';

  useEffect(() => {
    if (isDev || !shouldShowAds || adLoaded.current || !containerRef.current) return;

    const currentContainer = containerRef.current;

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      
      // Wait until the container has a valid measurable size
      if (currentContainer.offsetParent !== null && width > 0 && height > 0 && !adLoaded.current) {
        const insElement = currentContainer.querySelector('ins');
        if (insElement && !insElement.getAttribute('data-adsbygoogle-status')) {
          adLoaded.current = true;
          observer.disconnect();
          
          try {
            // @ts-expect-error - Google AdSense global
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          } catch (err) {
            // Gracefully handle AdBlockers without throwing console errors
            console.warn("AdSense initialization skipped. AdBlock may be active.");
          }
        }
      }
    });

    observer.observe(currentContainer);

    return () => observer.disconnect();
  }, [shouldShowAds]);

  if (!shouldShowAds) return null;

  if (isDev) {
    return (
      <div className={`flex justify-center items-center bg-slate-100 border-2 border-dashed border-slate-300 text-slate-400 text-sm font-bold rounded-xl w-full my-6 ${className}`} style={{ minHeight: "250px" }}>
        Google Ad Placeholder (In-Content)
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`ad-container flex justify-center items-center overflow-hidden w-full my-6 ${className}`} style={{ minHeight: "250px" }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-layout="in-article"
        data-ad-format={adFormat}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT}
        data-ad-slot={adSlot}
      />
    </div>
  );
}
