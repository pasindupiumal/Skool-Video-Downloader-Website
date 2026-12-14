---
title: "Video Saver for Skool vs SERP Skool Video Downloader (2026)"
seoTitle: "SkoolVideoSaver vs SERP Skool Video Downloader (2026)"
date: "2026-12-13"
lastUpdated: "2026-12-13"
author: "Pasindu Piumal"
category: "Comparisons"
users: "Ecosystem Audit"
icon: "video"
visualType: "vs-serp-skool-downloader"
keywords:
  - "serp skool video downloader"
  - "skoolvideosaver vs serp"
  - "apps.serp.co skool video downloader"
  - "skoolvideodownload.com review"
  - "serpapps skool-downloader github"
  - "bulk downloader for skool review"
  - "serp.store skool downloader pricing"
tldr: "Checked 13 December 2026: Four separate Chrome Web Store listings and domains including skoolvideodownload.com funnel into SERP's $37/month serp.store subscription (no lifetime plan, all sales final, YouTube omitted on CWS, proprietary GitHub ZIPs). Video Saver for Skool runs under one CWS listing with 5 free downloads per month, YouTube MP4 support in Chrome, $25/mo (7-day refund) or $49 Lifetime Pro (no refunds)."
description: "Video Saver for Skool vs SERP Skool Video Downloader (apps.serp.co): 4 CWS listings, $37/mo vs $25/mo & $49 lifetime, no-refund terms, and GitHub audit."
video_url: "/assets/videos/demo.mp4"
quickFacts:
  - label: "SERP CWS Footprint"
    value: "4 store listings funneling to serp.store"
  - label: "Pricing & Lifetime"
    value: "$25/mo or $49 lifetime vs $37/mo (no lifetime)"
  - label: "Refund & Free Tier"
    value: "7-day on Monthly (no Lifetime refund) + 5/mo vs All sales final + OTP"
  - label: "YouTube & GitHub"
    value: "CWS MP4 (ours) vs Proprietary ZIP sideload"
---

**Editorial Disclosure:** We build **Video Saver for Skool** (Pasindu Piumal / Foundry One LLC), so read this comparison with that context. Every competitor detail below — extension IDs, ratings, review quotes, HTTP redirects, checkout prices, refund clauses, and GitHub repository contents — was live-verified on **13 December 2026** from public primary sources listed at the end of this guide. We also document where SERP's tools still fit, including their 3-concurrent download queue, paired Bulk Downloader for existing SERP bundle subscribers, and resetting weekly free downloads.

## Quick Answer: Video Saver for Skool vs SERP Skool Video Downloader

**Video Saver for Skool** runs as one Chrome Web Store extension with **5 free downloads per month** (no sign-in), in-store **YouTube MP4 downloads**, **$25/month** (**7-day** refund) or **$49** [Lifetime Pro](/#pricing) (non-refundable). Across **4 Chrome Web Store listings** and domains like skoolvideodownload.com, **SERP** routes upgrades to a **$37/month** serp.store subscription (no lifetime plan, **all sales final**, email OTP, YouTube omitted on CWS).

## The 4-Listing SERP Chrome Web Store & Domain Ecosystem

Buyers researching Skool video downloaders often assume they are comparing four unrelated extensions on the Chrome Web Store. Live verification on **13 December 2026** shows that four distinct store listings — published under different titles, websites, and developer contact emails — share serp.store billing, serp.store privacy/support URLs, auth.serp.co OTP authentication, or identical release-bundle identifiers.

| CWS Listing & ID | Rating & Distribution (13 Dec 2026) | Users / Version / Updated | Free Tier & Price Shown on CWS | Publisher / Domain / Ecosystem Link |
| :--- | :--- | :--- | :--- | :--- |
| **Downloader for Skool** (`adjbknblejbhfmcefnhgkdboanoboimj`) | 3.7★ (30 ratings: 20×5★, 10×1★, zero 2★–4★) | 2K users, v4.0.32 (Dec 12, 2026) | 3 free downloads/week (email OTP); paid price omitted on CWS | serp.co (help@serp.co), links serp.ly/skool-video-downloader |
| **Bulk Downloader for Skool** (`nllaldlnaeddjgoaboodnelelhilpbli`) | 1.6★ (9 ratings: 1×5★, 1×2★, 7×1★) | 2K users, v4.0.35 (Dec 12, 2026) | 3 free single-lesson downloads/week (email OTP); bulk paid only | serp.co (help@serp.co); included free with $37/mo Downloader plan |
| **Skool Video Downloader** (`fpbpaieogebhjhcinckjdbdomofalppj`) | 4.4★ (13 ratings: 11×5★, 2×1★, zero 2★–4★) | 3K users, v1.5.12 (Nov 11, 2026) | 5 successful downloads every 7 days (email OTP); *"Prices are shown at checkout"* | support@serp.store; skoolvideodownload.com 307 -> apps.serp.co/skool-video-downloader?via=rako |
| **Skool Video Downloader – Lesson Saver** (`eobnmjacjfalknobknombdeninegjfbd`) | 0★ (No ratings) | 157 users, v4.0.32 (Dec 9, 2026) | 3 free downloads/week (email OTP); prints **$37/month** on CWS | aifarleythecoder@gmail.com; serp.store privacy & help.serp.store; exact name of GitHub v4.0.31 ZIP |

Here are the verified technical and HTTP connections tying these storefronts together:

- **skoolvideodownload.com redirects to apps.serp.co:** The Chrome Web Store listing for Skool Video Downloader (`fpbpaieogebhjhcinckjdbdomofalppj`) lists https://skoolvideodownload.com as its official website. Requesting https://skoolvideodownload.com/ returns an HTTP **307** redirect to https://apps.serp.co/skool-video-downloader?via=rako, and the listing's developer email (support@serp.store), privacy policy (serp.store/legal/browser-extensions-privacy), and support portal (help.serp.store/en/) all point directly to SERP Store.
- **Unified serp.store checkout routing:** Clicking checkout at https://apps.serp.co/checkout/skool-video-downloader returns an HTTP **302** redirect to https://serp.store/buy/1-app-premium-plan?intent=...&ctx=.... Visiting `/buy/1-app-premium-plan` without an active `intent` token returns a **307** redirect to https://apps.serp.co/apps while preserving partner and affiliate query parameters (such as `serp_partners_id` and `affiliateId=github`).
- **Shared extension code and backend with Lesson Saver:** Although Skool Video Downloader – Lesson Saver (`eobnmjacjfalknobknombdeninegjfbd`) uses aifarleythecoder@gmail.com as its Chrome Web Store contact, its store privacy and support links go to serp.store and help.serp.store. Inspecting the compiled v4.0.31 ZIP published on github.com/serpapps/skool-downloader confirms that its `manifest.json` is literally named **"Skool Video Downloader – Lesson Saver"**, and its bundled `site-config.js` and `auth-ui.js` point to https://auth.serp.co, https://ghl-check-license-worker-v2.farleythecoder.workers.dev, https://serp.ly/skool-video-downloader, and https://help.serp.store/en/.
- **Additional SERP marketing domain (skooldownloader.com):** The exact-match domain https://skooldownloader.com/ also funnels visitors into the same ecosystem via serp.ly/skool-downloader?via=emd, CWS `adjbknblejbhfmcefnhgkdboanoboimj`, and github.com/serpapps/skool-downloader.

> **Domain Disambiguation (Not Affiliated With SERP):** Two similarly named third-party websites are **independent** and are **not** part of the serp.co / serp.store network: skool-downloader.com (operated by aaronhma/skool-downloader) and www.skoolvideodownloader.com (published by Jad Taha at $9/month). Do not confuse those independent projects with skoolvideodownload.com or skooldownloader.com.

## Side-by-Side Feature & Privacy Comparison (Checked 13 December 2026)

If you want the shorter, single-extension comparison against Downloader for Skool alone, see [Video Saver for Skool vs Downloader for Skool](/blog/video-saver-for-skool-vs-downloader-for-skool). The table below compares **Video Saver for Skool** against the broader **SERP Skool Video Downloader ecosystem**.

| Criteria | Video Saver for Skool | SERP Skool Video Downloader Ecosystem (serp.co / serp.store) |
| :--- | :--- | :--- |
| **Publisher & Store Footprint** | Pasindu Piumal / Foundry One LLC (1 CWS listing) | serp.co / serp.store / aifarleythecoder@gmail.com (4 CWS listings) |
| **CWS Rating & Version** | 5.0★ (1 rating), 1K users, v2.3.3 (Dec 4, 2026) | 3.7★ (30 ratings, v4.0.32), 1.6★ (9 ratings, v4.0.35), 4.4★ (13 ratings, v1.5.12), 0★ (v4.0.32) |
| **Supported Desktop Browsers** | Chrome, Edge, Brave, Opera (Windows, macOS, Linux) | Chromium browsers on CWS; GitHub Releases ships identical Chromium ZIPs (Chrome, Brave, Edge, Opera, Whale, Yandex); `README.md` states **Firefox, Safari, and mobile are unsupported** |
| **Skool Native (Mux), Loom, Vimeo, Wistia** | Yes (MP4 directly from standard CWS extension) | Yes (MP4 locally in Chrome) |
| **YouTube Embeds** | **Yes** (works inside standard CWS extension) | **Omitted on all 4 CWS listings**; bulk backups skip YouTube videos; single-lesson YouTube requires sideloading a GitHub ZIP |
| **Bulk / Queue Features** | 1-click per-lesson MP4 download | 3-concurrent queue + paired Bulk Downloader for Skool (non-YouTube) while paid subscription is active |
| **Free Trial & Friction** | **5 free downloads per month** (no sign-in or card upfront) | 3 downloads/week (or 5 every 7 days on `fpbpaieogebhjhcinckjdbdomofalppj`), **email OTP sign-in required** |
| **Monthly Price** | **$25/month** | **$37.00 USD/month** (SERP App Premium; all-apps bundle $79/month) |
| **Annual / Lifetime Price** | **$49 one-time Lifetime Pro** ([current price](/#pricing)) | Yearly toggle (*"Save $115 USD vs monthly"*, ~$329/yr implied); bundle $879/yr; **no one-time lifetime plan** |
| **Refund Policy** | **7-day on Monthly** (no refunds on Lifetime Pro) | **All sales are final** (apps.serp.co/refund-policy & serp.store/legal/refund-policy) |
| **Processing & CWS Data Disclosures** | 100% local in browser; device ID for free quota | Local HLS-to-MP4 in browser; Downloader for Skool CWS declares PII, Auth, User activity, and Website content |

## Pricing, Billing Shifts & 1-to-12-Month Cost Math

Pricing transparency is one of the sharpest contrasts between the two products. On **13 December 2026**, only the smallest of the four SERP-linked Chrome Web Store listings (Skool Video Downloader – Lesson Saver, 157 users) printed the **$37/month** subscription price directly in its store description. The two larger listings (Downloader for Skool with 2K users and Skool Video Downloader with 3K users) omit the monthly dollar amount on the Chrome Web Store, routing buyers to checkout ("Prices are shown at checkout" / serp.ly/skool-video-downloader).

Live checkout on serp.store/buy/1-app-premium-plan and a Nov 14, 2026 Chrome Web Store developer reply by brian farley confirm the current pricing structure:

- **SERP App Premium (single app):** **$37.00 USD/month**, which unlocks Downloader for Skool and automatically includes Bulk Downloader for Skool while the subscription stays active.
- **SERP Annual Toggle:** Advertised as *"Save $115 USD vs monthly"* (~$329/year implied against $444/year).
- **SERP All-Apps Bundle:** **$79/month** or **$879 USD/year**.
- **One-Time Lifetime Option:** **None.** There is no one-time lifetime purchase on apps.serp.co or serp.store. (Public CWS review history on Bulk Downloader for Skool also shows a Feb 4, 2026 user asking about a "license key" / "product key," with the developer replying on Nov 15, 2026 that the older license-key flow was replaced by email OTP sign-in.)

Here is what each option costs over 1 to 12 months:

| Timeframe | Video Saver Monthly ($25/mo) | Video Saver Lifetime Pro ($49 one-time) | SERP App Premium ($37/mo) | SERP Annual (~$329/yr implied) | SERP Bundle ($79/mo) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1 month** | $25 | $49 | $37 | $329 upfront | $79 |
| **2 months** | $50 | **$49 (breaks even)** | $74 | $329 upfront | $158 |
| **3 months** | $75 | **$49 (saves $62 vs SERP monthly)** | $111 | $329 upfront | $237 |
| **6 months** | $150 | **$49 (saves $173 vs SERP monthly)** | $222 | $329 upfront | $474 |
| **12 months** | $300 | **$49 (saves $395 vs SERP monthly)** | $444 | ~$329 | $948 *($879/yr)* |

**Refund terms matter just as much as sticker price:**

- **Video Saver for Skool** includes a **7-day no-questions-asked refund policy** on **Standard Monthly ($25/month)** via hello@skoolvideosaver.com; one-time **Lifetime Pro ($49)** purchases are **non-refundable** (test with the 5 free downloads per month first).
- **SERP (apps.serp.co/refund-policy and serp.store/legal/refund-policy, last updated April 2026)** states verbatim: *"All sales are final. We do not offer refunds on products or services once a purchase is completed, except where required by law."* Section 4 of the same policy adds a waiver of refund and chargeback claims once digital access details are emailed.

Because SERP sales are final, buyers who need to archive a single Skool community for one month pay $12 more with SERP ($37 vs $25) with zero refund safety net; buyers keeping a downloader past month two pay $74 to $444/year with SERP compared with $49 one-time for Video Saver for Skool Lifetime Pro.

## Public Chrome Web Store Review Record (Verified 13 December 2026)

Every rating and quote below comes directly from the live public Chrome Web Store review tabs checked on **13 December 2026**. Rather than summarizing secondhand claims, here is the verifiable public record across all four SERP-linked listings:

### 1. Bulk Downloader for Skool (1.6★ across 9 ratings: 1×5★, 1×2★, 7×1★)

The Chrome Web Store overview notes that this listing previously distributed an older Downloader for Skool build before auto-updating into Bulk Downloader for Skool (v4.0.35, updated Dec 12, 2026). All four public text reviews visible on the store page raise reliability or access issues:

- **Stuart Baulk (Nov 27, 2026, 1★, v4.0.30):** *"Didn't work. Gives error message that you need a paid version to perform bulk downloads, can only download a single lesson. Select single lesson instead, get the same error message. Not prepared to pay for pro version if free version can't even demonstrate that it works."*
- **The Demi God (Jul 11, 2026, 1★, v4.0.5)** and **Fakeologist v1 (May 13, 2026, 1★, v4.0.5):** Both posted "doesn't work" (spelled "doesnt' work" by the first reviewer). On Nov 15, 2026, brian farley (Developer badge) replied to both directing them to serp.store/support.
- **S (Feb 4, 2026, 2★, v2.2.3):** Noted confusion over needing a "license key" vs buying a "product key". On Nov 15, 2026, brian farley (Developer) replied that the license-key step had been replaced by email OTP sign-in.

### 2. Downloader for Skool (3.7★ across 30 ratings: 20×5★, 0×4★, 0×3★, 0×2★, 10×1★)

Ratings on the flagship listing are split strictly between 5★ (20) and 1★ (10), with zero 2★, 3★, or 4★ reviews:

- **Pricing complaint & developer confirmation:** On Jul 11, 2026 (1★, v4.0.5), The Demi God wrote: *"it's way too expensive. costs 37$/month. the video downlaoder one time purchase for 17$ did same thing. totally not worth it."* On Nov 14, 2026, **brian farley (Developer badge)** replied: *"Thanks for the honest feedback. Downloader for Skool is $37 a month. So you can check it's worth it before paying, sign in with your email and you get 3 free downloads a week, no card needed. If something doesn't work for you, write to us at serp.store/support."*
- **Public reviewer/developer display-name record:** On the same Chrome Web Store reviews page, two 5★ review entries dated **Nov 22, 2025** (v2.2.6) appear under the display name **Brian Farley**: (1) *"Sick extension works perfectly! Gotta pay but it's worth it."* and (2) *"Great for downloading videos from skool. I tested it on vimeo, loom, wistia, skool native and YT embeds and they all work perfectly!"* Separately, the Developer-badged replies on Nov 14–15, 2026 across both Downloader for Skool and Bulk Downloader for Skool carry the display name **brian farley**, and github.com/serpapps/skool-downloader/LICENSE lists **Copyright (c) 2024-2026 Brian Farley & Devin Schumacher / SERP APPS**. We state only these publicly visible store and repository records so readers can inspect the Chrome Web Store reviews tab themselves and weigh the 3.7★ average accordingly.

### 3. Skool Video Downloader (4.4★ across 13 ratings: 11×5★, 2×1★) & Lesson Saver (0★)

- On Skool Video Downloader (`fpbpaieogebhjhcinckjdbdomofalppj`, v1.5.12), **Tanya Hopper** (Aug 16, 2026, 1★, v1.5.3) wrote: *"Doesn't work. Downloads 95% of the video and then crashes."* A second 1★ reviewer (rottens shop, Dec 5, 2026, v1.5.12) similarly reported downloads stalling at 95%, criticized the $37/month price, and pointed out that multiple Chrome Web Store listings route into SERP.
- On Skool Video Downloader – Lesson Saver (`eobnmjacjfalknobknombdeninegjfbd`, 157 users, v4.0.32), there are currently **no public ratings or reviews**.

*(For transparency on our own listing: **Video Saver for Skool** currently has 1K users and 1 public 5.0★ rating on the Chrome Web Store as of 13 December 2026 — a much smaller public review sample than SERP's 30 ratings, which is why we provide **5 free downloads per month** with zero sign-in plus a **7-day unconditional refund on Standard Monthly** so you can verify it on your own lessons first before considering non-refundable Lifetime Pro.)*

## GitHub Audit: `serpapps/skool-downloader` vs True Open-Source Tools

Because github.com/serpapps/skool-downloader has 459 stars and 38 forks, many buyers assume SERP's extension is free or open-source software. A direct inspection of both SERP GitHub repositories on **13 December 2026** shows otherwise:

1. **Proprietary "Viewing Only" License (Not Open Source):** Although `package.json` inside `serpapps/skool-downloader` contains a stale `"license": "MIT"` field, the repository's authoritative `LICENSE` file is a **PROPRIETARY SOFTWARE LICENSE** (Copyright (c) 2024-2026 Brian Farley & Devin Schumacher / SERP APPS. All Rights Reserved.) that explicitly imposes six restrictions: **1. VIEWING ONLY**, **2. NO COPYING**, **3. NO MODIFICATION**, **4. NO DISTRIBUTION**, **5. NO COMMERCIAL USE**, and **6. NO FORKING** (GitHub's API reports `spdx_id: NOASSERTION`).
2. **Frozen Minified Snapshot & Compiled Release ZIPs:** Rather than an active open-source codebase with readable commits and build scripts, `src/` inside `serpapps/skool-downloader` contains only a **frozen, minified/bundled Chrome v4.0.13 snapshot** committed once on **Sep 17, 2026** (`014352f` — single-line minified JavaScript, `src/serp-bundles/background-service-worker.graph.js`, `src/.serp-meta/watermark.json` stamped `ver: "4.0.13"`, and a placeholder `index.js`). Every newer release (v4.0.20 through v4.0.31, latest Dec 3, 2026) is distributed solely as compiled browser ZIP archives on GitHub Releases, while the Chrome Web Store is on v4.0.32 with no unminified source history or build pipeline for v4.0.14–v4.0.32. Its companion repository, github.com/serpapps/skool-bulk-downloader (0 stars, created Nov 7, 2026), contains **only two files** on its main branch (`LICENSE` Proprietary and `README.md`) — zero source code — and publishes compiled ZIPs only under Releases (v4.0.35, Dec 6, 2026).
3. **Why SERP Uses GitHub for YouTube Sideloading — and the Firefox Discrepancy:** All four SERP Chrome Web Store listings omit YouTube support, and apps.serp.co/skool-bulk-downloader explicitly notes: *"Bulk backups skip YouTube videos: the lesson's text and resources are still saved, and the report lists the lesson as skipped."* To save YouTube embeds one by one, SERP instructs users to manually download and sideload the GitHub release ZIP ("full version") in browser Developer Mode. Notably, the `README.md` omits the $37/month price and All sales are final refund terms, and explicitly states (updated Nov 10, 2026) that **Firefox, Safari, and mobile browsers are NOT supported** — confirmed by Releases shipping six identical 1.44 MB Chromium ZIPs (Chrome, Brave, Edge, Opera, Whale, Yandex) with **no Firefox ZIP**, even though skooldownloader.com still claims Firefox support via GitHub ZIP.

| Dimension | Video Saver for Skool (CWS) | `serpapps/skool-downloader` (GitHub) | True Open-Source CLI (`yt-dlp` / `balmasi/skool-downloader`) |
| :--- | :--- | :--- | :--- |
| **License** | Commercial extension | PROPRIETARY SOFTWARE LICENSE (Viewing Only / No Forking) | Open-source (publicly inspectable CLI repositories) |
| **Code Distribution** | Standard reviewed Chrome Web Store build (v2.3.3) | Frozen minified v4.0.13 snapshot + compiled v4.0.31 Chromium ZIPs | Full readable source code, commit history, and build scripts |
| **YouTube Embeds in Skool** | **Yes**, works inside standard CWS build | Requires manual Developer Mode ZIP sideload (skipped in Bulk backups) | **Yes**, via terminal commands and browser cookies |
| **Setup Friction** | 1-click CWS install, no sign-in upfront | Manual Developer Mode sideload + email OTP sign-in | Command-line setup (`yt-dlp`, `ffmpeg`, cookie flags) |
| **Cost & Refund** | 5/mo free; $25/mo (7-day refund) or $49 lifetime (non-refundable) | 3/wk free; $37/mo (All sales are final) | $0 completely free |

If you want genuinely free, auditable open-source tooling and are comfortable in a terminal, read our full walkthrough comparing [yt-dlp vs a browser extension for Skool videos](/blog/yt-dlp-vs-extension-for-skool-videos).

## Where SERP Still Fits (And Who Should Choose Video Saver for Skool)

An honest comparison acknowledges where a competitor has genuine capabilities. Here is how to decide based on your actual workflow:

**SERP's Skool Downloader ecosystem can still fit if:**
- You **already pay for the SERP all-apps bundle** ($79/month or $879/year) for other serp.store tools, so Downloader for Skool and Bulk Downloader for Skool cost you nothing extra.
- You specifically want a **3-concurrent download queue** or **whole-classroom folder/notes backup** for **non-YouTube** lessons, and you confirm on the free weekly quota first that your specific classroom works without errors before purchasing under the no-refund policy.
- You only need **1–5 non-YouTube lessons per week**, do not mind email OTP sign-in, and want a free allowance that resets every 7 days (3/week on Downloader for Skool, 5 every 7 days on Skool Video Downloader).
- You run **Whale or Yandex** desktop browsers and are willing to install compiled ZIP packages manually from GitHub Releases.

**Video Saver for Skool is the stronger choice if:**
- Your Skool communities include **unlisted YouTube coaching calls or Q&A replays** and you want MP4 downloads inside a **standard Chrome Web Store extension** without Developer Mode ZIP sideloading.
- You want predictable, lower pricing — **$25/month** for a one-month course backup or **$49 one-time** for [Lifetime Pro](/#pricing), saving $62 over 3 months and $395 over 12 months compared with $37/month.
- You want to test on your real lessons immediately with **5 free downloads per month** (no email OTP or credit card upfront) and have a **7-day no-questions-asked refund policy on Standard Monthly ($25/month)** (Lifetime Pro is non-refundable).
- You prefer one transparent Chrome Web Store listing, publisher (Foundry One LLC), and support channel (hello@skoolvideosaver.com).

Want to compare every Skool downloader on the market? Read our [complete Skool video downloader alternatives guide](/blog/skool-video-downloader-alternatives), our focused head-to-head [Video Saver for Skool vs Downloader for Skool](/blog/video-saver-for-skool-vs-downloader-for-skool), or our [step-by-step guide to downloading Skool videos](/blog/how-to-download-skool-videos). You can also view [current Video Saver for Skool pricing](/#pricing) before your community membership expires.

## Frequently Asked Questions

### Why are there four different SERP-linked Skool downloader extensions on the Chrome Web Store?
As verified on 13 December 2026, four separate Chrome Web Store listings (Downloader for Skool, Bulk Downloader for Skool, Skool Video Downloader via skoolvideodownload.com, and Skool Video Downloader – Lesson Saver) connect to the same serp.store billing, privacy/support pages, or auth.serp.co OTP login infrastructure. While they carry slightly different titles and free-tier limits (3/week or 5 every 7 days), paid upgrades route into the same $37/month SERP App Premium subscription ecosystem.

### How much does SERP's Skool Video Downloader actually cost in 2026?
Live checkout on serp.store/buy/1-app-premium-plan and a Nov 14, 2026 Chrome Web Store developer reply confirm that Downloader for Skool costs $37.00 USD/month (which includes Bulk Downloader for Skool while active). There is also a yearly toggle advertised as saving $115 USD vs monthly (~$329/year implied) and a $79/month ($879/year) all-apps bundle. Only the 157-user Lesson Saver listing displays $37/month on its Chrome Web Store page.

### Does apps.serp.co or serp.store offer refunds or a one-time lifetime plan?
No. Both apps.serp.co/refund-policy and serp.store/legal/refund-policy (updated April 2026) state that *"All sales are final. We do not offer refunds on products or services once a purchase is completed, except where required by law,"* and no one-time lifetime plan is offered at checkout. By comparison, Video Saver for Skool offers Standard Monthly ($25/month) with a 7-day no-questions-asked refund policy, plus a non-refundable $49 one-time Lifetime Pro license (test with the free downloads first).

### Is github.com/serpapps/skool-downloader open-source software?
No. Despite a stale "MIT" string in `package.json`, the repository's `LICENSE` file is a PROPRIETARY SOFTWARE LICENSE (Viewing Only, No Copying, No Modification, No Distribution, No Commercial Use, No Forking). Its `src/` directory holds only a frozen, minified v4.0.13 bundle snapshot from Sep 17, 2026, while v4.0.20–v4.0.31 ship solely as compiled Chromium ZIPs on Releases (and `serpapps/skool-bulk-downloader` has zero source code on its main branch). For genuinely open-source downloads, use `yt-dlp` or `balmasi/skool-downloader`.

### Can SERP's Chrome Web Store extension or Bulk Downloader save YouTube videos in Skool?
No. All four SERP-linked Chrome Web Store listings omit YouTube from their supported platforms, and apps.serp.co/skool-bulk-downloader states that bulk backups skip YouTube videos. To download YouTube embeds through SERP, users must manually sideload the GitHub release ZIP in Developer Mode. Video Saver for Skool downloads YouTube embeds as MP4 directly inside its standard Chrome Web Store extension.

### Is skoolvideodownload.com affiliated with SERP, and what about skool-downloader.com?
Yes, https://skoolvideodownload.com/ returns a live HTTP 307 redirect to https://apps.serp.co/skool-video-downloader?via=rako, and skooldownloader.com also links into SERP's extension and serp.ly checkout. However, skool-downloader.com (aaronhma/skool-downloader) and www.skoolvideodownloader.com (Jad Taha, $9/month) are independent third-party tools not affiliated with SERP.

*Primary Sources (checked 13 December 2026): [Downloader for Skool CWS](https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj), [Bulk Downloader for Skool CWS](https://chromewebstore.google.com/detail/bulk-downloader-for-skool/nllaldlnaeddjgoaboodnelelhilpbli), [Skool Video Downloader CWS](https://chromewebstore.google.com/detail/skool-video-downloader/fpbpaieogebhjhcinckjdbdomofalppj), [Skool Video Downloader – Lesson Saver CWS](https://chromewebstore.google.com/detail/skool-video-downloader-%E2%80%93/eobnmjacjfalknobknombdeninegjfbd), [apps.serp.co/skool-video-downloader](https://apps.serp.co/skool-video-downloader), [apps.serp.co/skool-bulk-downloader](https://apps.serp.co/skool-bulk-downloader), [apps.serp.co/refund-policy](https://apps.serp.co/refund-policy), [serp.store/legal/refund-policy](https://serp.store/legal/refund-policy), [skoolvideodownload.com](https://skoolvideodownload.com/), [skooldownloader.com](https://skooldownloader.com/), [serpapps/skool-downloader on GitHub](https://github.com/serpapps/skool-downloader), [serpapps/skool-bulk-downloader on GitHub](https://github.com/serpapps/skool-bulk-downloader), [yt-dlp on GitHub](https://github.com/yt-dlp/yt-dlp), [balmasi/skool-downloader on GitHub](https://github.com/balmasi/skool-downloader), and [Video Saver for Skool CWS](https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca).*
