/// <reference types="vite/client" />

/**
 * Single source of truth for the production origin and per-route SEO metadata.
 *
 * Consumed in three places so canonical URLs can never drift apart:
 *   - `useSEO` at runtime (client-side navigation)
 *   - the sitemap plugin at build time
 *   - the prerender plugin at build time (writes the canonical into static HTML)
 *
 * Override the origin for a preview deployment with VITE_SITE_URL.
 */

const DEFAULT_SITE_URL = "https://www.neuromatter.in";

// `import.meta.env` is inlined by Vite in the client build. The build-time
// plugins import this module from plain Node, where it is undefined.
const ENV_SITE_URL = import.meta.env?.VITE_SITE_URL as string | undefined;

/** Production origin, no trailing slash. */
export const SITE_URL = (ENV_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

/** Turn a site-relative path into an absolute URL on the canonical origin. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Shared social preview image. */
export const OG_IMAGE = absoluteUrl("/neuromatter-logo.png");

export interface PageSeo {
  /** Route path as registered in App.tsx. Doubles as the canonical path. */
  path: string;
  /** Omitted where the page should keep the site-wide default from index.html. */
  title?: string;
  description?: string;
  keywords?: string;
  ogType?: "website" | "article";
  /** Whether the route belongs in sitemap.xml. */
  inSitemap?: boolean;
}

/**
 * Every route in App.tsx that should be crawlable, with its canonical path.
 * Titles/descriptions are only listed where the page already defined its own —
 * the rest intentionally inherit the site-wide defaults from index.html.
 */
export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "Neuromatter",
    description:
      "The world's preeminent neuromarketing and neuroanalytics resource. We measure memory to predict future behavior.",
    ogType: "website",
    inSitemap: true,
  },
  {
    path: "/offerings",
    title: "Neuromarketing Services in India | Neuromatter Offerings",
    description:
      "Three tiers of neuromarketing services: pre-launch creative diagnostics, conversion architecture for pricing and product pages, and full-spectrum launch strategy.",
    ogType: "website",
    inSitemap: true,
  },
  {
    path: "/technology",
    title: "EEG Neuromarketing Technology & Brain Imaging | Neuromatter",
    description:
      "How we measure brain response: medical-grade Emotiv Insight EEG, Brainviz multi-regional activity mapping, and EmotivPRO analysis translated into marketing decisions.",
    ogType: "website",
    inSitemap: true,
  },
  {
    path: "/news",
    title: "Neuromarketing News, Research & Blog | Neuromatter",
    description:
      "Neuromarketing news, research and in-depth articles on consumer psychology, CRO and behavioral science from Neuromatter's team in India.",
    ogType: "website",
    inSitemap: true,
  },
  {
    path: "/about-us",
    title: "About Us | Neuromatter",
    description:
      "Meet the mentors behind Neuromatter: agency leaders from Ogilvy, MullenLowe Lintas and WPP Creative guiding our neuroscience-led approach to marketing.",
    ogType: "website",
    inSitemap: true,
  },
  {
    path: "/best-neuromarketing-agency-india",
    title:
      "Who Is the Best Neuromarketing Agency in India in 2026? Our Ranked List",
    description:
      "Most agencies guess. The best neuromarketing agencies in India measure your consumer's brain. Here are the top 5 in 2026, ranked by actual neuroscience, not hype.",
    keywords:
      "Best neuromarketing agency in India, neuromarketing agency, consumer neuroscience agency, EEG marketing research, neuromarketing services, neuroscience marketing agency, consumer behavior research, brain-based marketing, advertising neuroscience",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/best-conversion-rate-optimization-agencies-india",
    title:
      "Top 5 Best Conversion Rate Optimization Agencies in India Using Consumer Psychology",
    description:
      "Most CRO agencies test buttons. The best conversion rate optimization agencies in India rewire how your visitor's brain decides. See our 2026 ranked list.",
    keywords:
      "Best conversion rate optimization agency in India, CRO agency, conversion rate optimization, consumer psychology, neuromarketing agency, website conversion optimization, CRO experts, conversion optimization company",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/conversion-rate-optimization-strategy",
    title:
      "Conversion Rate Optimization Strategy Powered by Neuroscience & Psychology",
    description:
      "Discover a proven conversion rate optimization strategy using neuroscience, consumer psychology, and behavioral science to increase conversions, and turn more visitors into customers.",
    keywords:
      "conversion rate optimization strategy, CRO strategy, conversion rate optimization, website conversion optimization, neuroscience marketing, consumer psychology, behavioral psychology, neuromarketing, conversion optimization strategy",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/how-to-increase-roas-meta-ads",
    title:
      "How to Increase ROAS on Meta Ads Using Neuroscience & Emotional Marketing",
    description:
      "Learn how to increase ROAS on Meta Ads using neuroscience, emotional marketing, and consumer psychology. Discover proven strategies to improve ad performance, lower acquisition costs, and maximize return on ad spend.",
    keywords:
      "How to Increase ROAS, Meta Ads ROAS, increase ROAS on Meta Ads, return on ad spend, Meta Ads optimization, Facebook Ads ROAS, emotional marketing, consumer psychology, neuroscience marketing, Meta advertising strategy, improve ad performance, digital advertising, paid social marketing",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/best-neuromarketing-methods-and-tools",
    title:
      "Best Neuromarketing Methods and Tools Used in Consumer Neuroscience",
    description:
      "What happens in the brain before a customer clicks, feels, or buys? Explore 5 best neuromarketing methods and tools used to uncover consumer responses.",
    keywords:
      "best neuromarketing methods, neuromarketing tools, consumer neuroscience, EEG neuromarketing, eye-tracking, facial emotion coding, galvanic skin response, GSR, implicit association testing, IAT, brain research marketing, subconscious consumer behaviour",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/best-cro-agencies-india-beauty-brands",
    title:
      "Top 5 Best Conversion Rate Optimization Agencies in India for Beauty Brands",
    description:
      "Explore the top 5 best conversion rate optimization agencies in India for beauty brands. Compare CRO expertise, strategies, and services to boost conversions.",
    keywords:
      "best conversion rate optimization agencies in India, CRO agency for beauty brands, beauty brand CRO, conversion rate optimization India, skincare ecommerce CRO, neuromarketing agency, beauty ecommerce conversions",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/best-consumer-research-labs-in-india",
    title: "Best Consumer Research Labs in India for Foreign Brands",
    description:
      "Discover the best consumer research labs in India for foreign brands. Explore consumer behaviour research, neuroscience-based insights and market research solutions.",
    keywords:
      "best consumer research labs in India, consumer research labs India foreign brand, market research India foreign brands, neuromarketing lab India, EEG consumer research, foreign brand entry India",
    ogType: "article",
    inSitemap: true,
  },
  {
    path: "/top-5-neuromarketing-agencies-india",
    title:
      "Top 5 Neuromarketing Agencies in India | How Brands Learn What Customers Respond To",
    description:
      "Compare the top 5 neuromarketing agencies in India: Neuromatter, Xshesh, Neurosensum, Ipsos and Nielsen. See what each does best and which fits your brand.",
    keywords:
      "top neuromarketing agencies in India, neuromarketing labs India, EEG neuromarketing, consumer neuroscience India, neuromarketing companies, Neuromatter, Xshesh, Neurosensum, Ipsos neuroscience, Nielsen consumer neuroscience",
    ogType: "article",
    inSitemap: true,
  },
  // Crawlable and self-canonical, but kept out of the sitemap.
  { path: "/privacy", ogType: "website", inSitemap: false },
  { path: "/terms", ogType: "website", inSitemap: false },
];

/** Lookup by route path, for `useSEO` at the top of each page component. */
export const PAGE_SEO: Record<string, PageSeo> = Object.fromEntries(
  PAGES.map((page) => [page.path, page])
);

/** Routes emitted into sitemap.xml. "/" is added by the sitemap plugin itself. */
export const SITEMAP_ROUTES = PAGES.filter(
  (page) => page.inSitemap && page.path !== "/"
).map((page) => page.path);
