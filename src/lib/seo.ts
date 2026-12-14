import { AUTHOR } from "@/lib/author";
import { SITE_URL, SITE_NAME, CHROME_STORE_URL, DISCORD_INVITE_URL, FREE_DOWNLOADS, MONTHLY_PRICE } from "@/lib/site";

export type FaqItem = { q: string; a: string };

/** Serialise JSON-LD safely for inlining in a <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Foundry One LLC",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  description: "Independent browser extension that saves Skool classroom and community videos as MP4 files locally.",
  email: "hello@skoolvideosaver.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "hello@skoolvideosaver.com",
    availableLanguage: "en",
  },
  founder: {
    "@type": "Person",
    "@id": `${AUTHOR.url}#person`,
    name: AUTHOR.name,
    url: AUTHOR.url,
    jobTitle: AUTHOR.jobTitle,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    sameAs: [AUTHOR.url, AUTHOR.linkedin, AUTHOR.github],
  },
  sameAs: [CHROME_STORE_URL, DISCORD_INVITE_URL],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: ["Skool Video Downloader", "Skool Video Saver"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export function homePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: "Skool Video Downloader - Save Skool Videos to MP4 (5 Free)",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#software` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/opengraph-image.jpg`,
      width: 1200,
      height: 630,
    },
    inLanguage: "en",
    dateModified: "2026-12-13",
  };
}

export function softwareSchema(lifetimePrice: number | string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE_NAME,
    alternateName: "Skool Video Downloader",
    description: `Chrome extension that downloads Skool videos (native Skool player, YouTube, Loom, Vimeo and Wistia) as MP4 files. Processing is local. ${FREE_DOWNLOADS} free downloads included.`,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image.jpg`,
    dateModified: "2026-12-13",
    applicationCategory: "BrowserApplication",
    operatingSystem: "Chrome, Edge, Brave, Opera (Windows, macOS, Linux)",
    featureList: [
      "Skool native player (Mux/HLS) MP4 downloads",
      "Embedded YouTube, Loom, Vimeo, and Wistia video downloads",
      "Local in-browser MP4 conversion with zero video uploads",
      "Desktop support for Chrome, Edge, Brave, and Opera (Windows, macOS, Linux)",
      `${FREE_DOWNLOADS} free trial downloads with no credit card required`,
    ],
    downloadUrl: CHROME_STORE_URL,
    installUrl: CHROME_STORE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: [
      {
        "@type": "Offer",
        name: `Free (${FREE_DOWNLOADS} downloads)`,
        price: "0",
        priceCurrency: "USD",
        url: `${SITE_URL}/#pricing`,
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Standard Monthly",
        price: String(MONTHLY_PRICE),
        priceCurrency: "USD",
        url: `${SITE_URL}/#pricing`,
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(MONTHLY_PRICE),
          priceCurrency: "USD",
          billingDuration: "P1M",
          unitCode: "MON",
        },
      },
      {
        "@type": "Offer",
        name: "Lifetime Pro",
        price: String(lifetimePrice),
        priceCurrency: "USD",
        url: `${SITE_URL}/#pricing`,
        availability: "https://schema.org/InStock",
      },
    ],
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export function articleSchema(p: {
  title: string;
  description: string;
  slug: string;
  date?: string;
  modified?: string;
  keywords?: string[];
  wordCount?: number;
  category?: string;
}) {
  const url = `${SITE_URL}/blog/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.description,
    image: `${SITE_URL}/opengraph-image.jpg`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    datePublished: p.date,
    dateModified: p.modified || p.date,
    inLanguage: "en-US",
    articleSection: p.category || "Guides",
    ...(p.keywords && p.keywords.length ? { keywords: p.keywords.join(", ") } : {}),
    ...(p.wordCount ? { wordCount: p.wordCount } : {}),
    author: {
      "@type": "Person",
      "@id": `${AUTHOR.url}#person`,
      name: AUTHOR.name,
      url: AUTHOR.url,
      jobTitle: AUTHOR.jobTitle,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: [AUTHOR.url, AUTHOR.linkedin, AUTHOR.github],
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function howToSchema(p: {
  name: string;
  description: string;
  url?: string;
  totalTime?: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    ...(p.url ? { "@id": `${p.url}#howto`, url: p.url } : {}),
    name: p.name,
    description: p.description,
    totalTime: p.totalTime || "PT2M",
    tool: [
      { "@type": "HowToTool", name: "Video Saver for Skool Chrome Extension" },
      { "@type": "HowToTool", name: "Google Chrome, Brave, Edge, or Opera Browser" },
    ],
    step: p.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function blogCollectionSchema(posts: { title: string; description: string; slug: string; date?: string }[], modified?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#collection`,
    name: "Skool Video Downloader Guides, Tutorials & Comparisons",
    description:
      "Step-by-step guides and comparisons for downloading Skool classroom lessons and community post videos (Skool native Mux, YouTube, Loom, Vimeo, and Wistia) as MP4 files.",
    url: `${SITE_URL}/blog`,
    ...(modified ? { dateModified: modified } : {}),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
        description: post.description,
      })),
    },
  };
}

/** Strip inline markdown formatting for plain-text JSON-LD fields. */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|\*|`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Pull "### Question" + answer paragraphs out of a "## Frequently Asked Questions" section. */
export function extractFaq(markdown: string): FaqItem[] {
  const normalized = markdown.replace(/\r\n/g, "\n");
  const m = normalized.match(
    /##\s+Frequently Asked Questions[ \t]*\n+([\s\S]*?)(?=\n##\s[^#]|\n\*Primary Source|$)/i
  );
  if (!m) return [];
  return m[1]
    .trim()
    .split(/(?:^|\n)###\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((block) => {
      const [rawQ, ...rest] = block.split("\n");
      const q = stripInlineMarkdown(rawQ.replace(/^#+\s*/, ""));
      const a = stripInlineMarkdown(rest.join(" "));
      return { q, a };
    })
    .filter((i) => i.q && i.a);
}

export function videoSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#demo-video`,
    name: "Video Saver for Skool demo: save Skool lessons as MP4",
    description: "Short demo of the Video Saver for Skool Chrome extension downloading a Skool lesson video as an MP4 file.",
    thumbnailUrl: `${SITE_URL}/assets/videos/demo-poster.webp`,
    uploadDate: "2026-11-07T00:00:00+00:00",
    duration: "PT28S",
    contentUrl: `${SITE_URL}/assets/videos/demo.mp4`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#webpage` },
  };
}

export function webPageSchema(p: { path: string; name: string; type?: "WebPage" | "ContactPage" }) {
  const url = `${SITE_URL}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": p.type || "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: p.name,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: p.name, item: url },
        ],
      },
    ],
  };
}

export function aboutPageSchema() {
  const url = `${SITE_URL}/about`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: `About ${SITE_NAME}`,
        description: `Independent browser extension built by ${AUTHOR.name} to save Skool classroom and community videos locally as MP4 files.`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About", item: url },
        ],
      },
    ],
  };
}
