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
  const insRef = useRef<HTMLModElement>(null);

  const isDev = process.env.NODE_ENV === 'development';

  useEffect(() => {
    if (isDev || !shouldShowAds || adLoaded.current || !insRef.current) return;

    const currentIns = insRef.current;

    const observer = new ResizeObserver(() => {
      // Wait until the ins element has a valid measurable size and is connected to the DOM
      if (currentIns && currentIns.isConnected && currentIns.offsetWidth > 0 && !adLoaded.current) {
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

    observer.observe(currentIns);

    return () => observer.disconnect();
  }, [shouldShowAds, isDev]);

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
    <div className={`ad-container w-full min-w-[160px] min-h-[600px] overflow-hidden my-4 ${className}`}>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", minWidth: "160px", minHeight: "600px" }}
        data-ad-client="ca-pub-6905643454506078"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
