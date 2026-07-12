"use client";

import React from 'react';
import AdSidebar from '@/components/ads/AdSidebar';
import AdResponsive from '@/components/ads/AdResponsive';
import { useAds } from '@/hooks/useAds';

export default function PageWithAdsLayout({ children }: { children: React.ReactNode }) {
  const { shouldShowAds } = useAds();

  // If ads shouldn't be shown, just render children directly.
  if (!shouldShowAds) {
    return <div className="w-full">{children}</div>;
  }

  return (
    <div className="relative w-full">
      {/* 
        Left Ad 
        - Hidden by default on smaller screens.
        - Appears at min-width 1632px with 160px width.
        - Expands to 300px width at min-width 1928px.
      */}
      <div className="hidden min-[1632px]:block absolute top-0 bottom-0 right-[100%] mr-4 min-[1928px]:mr-6 w-[160px] min-[1928px]:w-[300px] pointer-events-none z-0">
        <div className="sticky top-[90px] w-full pointer-events-auto">
          <AdSidebar adSlot="left-sidebar" className="w-full" />
        </div>
      </div>

      {/* 
        Right Ad 
        - Hidden by default on smaller screens.
        - Appears at min-width 1632px with 160px width.
        - Expands to 300px width at min-width 1928px.
      */}
      <div className="hidden min-[1632px]:block absolute top-0 bottom-0 left-[100%] ml-4 min-[1928px]:ml-6 w-[160px] min-[1928px]:w-[300px] pointer-events-none z-0">
        <div className="sticky top-[90px] w-full pointer-events-auto">
          <AdSidebar adSlot="right-sidebar" className="w-full" />
        </div>
      </div>

      {/* Main Content Area - Completely Unchanged */}
      <div className="relative z-10 w-full">
        {children}
        
        {/* Mobile/Tablet Bottom Responsive Ad */}
        {/* Hidden on screens where sidebars are visible */}
        <div className="mt-12 min-[1632px]:hidden">
          <AdResponsive adSlot="mobile-bottom" />
        </div>
      </div>
    </div>
  );
}
