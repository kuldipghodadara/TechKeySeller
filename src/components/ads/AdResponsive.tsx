"use client";

import { useEffect, useRef, useState } from 'react';
import { useAds } from '@/hooks/useAds';

interface AdProps {
  adSlot: string;
  adFormat?: string;
  className?: string;
  responsive?: boolean;
}

export default function AdResponsive({ adSlot, adFormat = "auto", className = "", responsive = true }: AdProps) {
  const { shouldShowAds } = useAds();
  const [adFailed, setAdFailed] = useState(false);
  const adLoaded = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isDev = process.env.NODE_ENV === 'development';

  useEffect(() => {
    if (isDev || !shouldShowAds || adLoaded.current || !containerRef.current) return;

    const currentContainer = containerRef.current;

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      
      // Wait until the container has a valid measurable size
      if (currentContainer.offsetParent !== null && width > 100 && height > 50 && !adLoaded.current) {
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

    // Watch for AdSense unfilled status
    const insElement = currentContainer.querySelector('ins');
    let mutationObserver: MutationObserver | null = null;
    let adTimeout: NodeJS.Timeout | null = null;

    if (insElement) {
      mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type === 'attributes' && mutation.attributeName === 'data-ad-status') {
            if (insElement.getAttribute('data-ad-status') === 'unfilled') {
              setAdFailed(true);
            }
          }
        }
      });
      mutationObserver.observe(insElement, { attributes: true });

      // Timeout for AdBlockers: if after 3 seconds the ins element is still empty, consider it failed
      adTimeout = setTimeout(() => {
        if (!insElement.innerHTML || insElement.innerHTML.trim() === '') {
          setAdFailed(true);
        }
      }, 3000);
    }

    return () => {
      observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
      if (adTimeout) clearTimeout(adTimeout);
    };
  }, [shouldShowAds, isDev]);

  if (!shouldShowAds || adFailed) return null;

  if (isDev) {
    return (
      <div className={`flex flex-col justify-center items-center bg-slate-50 border-2 border-dashed border-slate-300 text-slate-400 rounded-2xl w-full h-[90px] ${className}`}>
        <span className="text-sm font-bold">Google Ad Placeholder</span>
        <span className="mt-1 text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-500 rounded-full">Responsive</span>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`ad-container flex justify-center items-center overflow-hidden w-full my-4 ${className}`} style={{ minHeight: "90px" }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%" }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
