import { BLOG_POSTS, type BlogPostMeta } from "@/lib/blog/posts";
import { MONTH_NAMES_IT } from "@/lib/destinations/it/ui";

/**
 * Milestone 95 — Italian blog (/it/blog). Each Italian post has the same slug as its English post.
 * Only what is written here is listed: a post without an entry has no Italian page. The text
 * lives in components/blog/it/*. Facts, dates and prices stay identical to the English post.
 * Newest first, like the English list.
 */

export type ItBlogPostMeta = {
  /** Same slug as the English post. */
  slug: string;
  title: string;
  /** Up to 160 characters. */
  description: string;
  tags: string[];
  readMinutes: number;
};

/** The Italian blog index stays noindex (and out of the sitemap) until it has this many posts. */
export const IT_BLOG_HUB_MIN_POSTS = 5;

export const IT_BLOG_POSTS: readonly ItBlogPostMeta[] = [
  {
    slug: "marrakech-agadir-winter-sun-december-2026",
    title: "Marrakech e Agadir al sole d'inverno: meteo di dicembre, transfer dall'aeroporto e dove dormire",
    description: "Marrakech e Agadir a dicembre: giornate a circa 20 °C e 7 ore di sole. Come arrivare in medina dall'aeroporto in bus o taxi, più consigli per gli hotel.",
    tags: ["Sole d'inverno", "Marrakech", "Agadir", "Marocco"],
    readMinutes: 6,
  },
];

export function findItPost(slug: string): ItBlogPostMeta | null {
  return IT_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

/** The English post an Italian post belongs to (date, photo, tags for flight links). */
export function englishPostFor(slug: string): BlogPostMeta | null {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

/** "4 dicembre 2026" */
export function postDateIt(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTH_NAMES_IT[m - 1]} ${y}`;
}

/** Other Italian posts to read next (listed order, not the current one). */
export function otherItPosts(current: string, max = 3): ItBlogPostMeta[] {
  return IT_BLOG_POSTS.filter((p) => p.slug !== current).slice(0, max);
}
