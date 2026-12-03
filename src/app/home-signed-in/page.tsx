import React from 'react';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import HomeView from "@/components/HomeView";
import { fetchLifetimePricingForDisplay } from "@/lib/pricing";

export const metadata = {
  title: 'Skool Video Downloader - Save Skool Videos to MP4 (5 Free)',
  description: 'Skool video downloader Chrome extension. Save Skool videos (native, YouTube, Loom, Vimeo, Wistia) as MP4, processed locally. 5 free downloads.',
  alternates: { canonical: '/' },
  robots: { index: false, follow: true },
};

// What "/" shows to a visitor who has a login cookie. Rendered per request so
// an expired session still gets the signed-out buttons.
export const dynamic = 'force-dynamic';

export default async function SignedInHome() {
  const session = await getServerSession(authOptions);
  return <HomeView session={Boolean(session)} pricing={await fetchLifetimePricingForDisplay()} />;
}
