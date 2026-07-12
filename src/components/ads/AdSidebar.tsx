"use client";

import { useEffect, useRef } from 'react';
import { useAds } from '@/hooks/useAds';

interface AdProps {
  position: "left" | "right";
  className?: string;
  responsive?: boolean;
}

export default function AdSidebar({ position, className = "", responsive = true }: AdProps) {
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
      if (width > 0 && height > 0 && !adLoaded.current) {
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
    });

    observer.observe(currentContainer);

    return () => observer.disconnect();
  }, [shouldShowAds]);

  if (!shouldShowAds) return null;

  if (isDev) {
    return (
      <div className={`flex flex-col justify-center items-center bg-slate-50 border-2 border-dashed border-slate-300 text-slate-400 rounded-2xl w-full h-[600px] ${className}`}>
        <span className="text-sm font-bold">Google Ad</span>
        <span className="text-sm font-bold">Placeholder</span>
        <span className="mt-4 text-xs font-bold px-3 py-1 bg-slate-200 text-slate-500 rounded-full">300 × 600</span>
      </div>
    );
  }

  const slot = position === "left" ? "4417742796" : "5374198873";

  return (
    <div ref={containerRef} className={`ad-container flex justify-center items-center overflow-hidden my-4 ${className}`} style={{ minHeight: "600px" }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-6905643454506078"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
