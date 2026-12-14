import React from 'react';
import HomeView from "@/components/HomeView";
import { LIFETIME_PRICING } from "@/lib/pricing";

export const metadata = {
  title: 'Skool Video Downloader - Save Skool Videos to MP4 (5 Free)',
  description: 'Skool video downloader Chrome extension. Save Skool videos (native, YouTube, Loom, Vimeo, Wistia) as MP4, processed locally. 5 free downloads.',
  alternates: { canonical: '/' },
};

// Built once as static HTML. Signed-in visitors are rewritten to
// /home-signed-in (see next.config.mjs).

export default function Home() {
  return <HomeView session={false} pricing={LIFETIME_PRICING} />;
}
