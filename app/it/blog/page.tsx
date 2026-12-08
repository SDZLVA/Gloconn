import type { Metadata } from "next";
import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { IT_BLOG_HUB_MIN_POSTS, IT_BLOG_POSTS, englishPostFor, postDateIt } from "@/lib/blog/it/posts";

/**
 * Milestone 95 — Italian blog index (/it/blog). Kept out of search results until at least
 * IT_BLOG_HUB_MIN_POSTS Italian posts exist, so Google is not shown a nearly empty page.
 */

const TITLE = "Blog di viaggio";
const DESCRIPTION = "Idee di viaggio low cost da Glooconn: weekend economici, i mesi migliori per volare e come organizzare un viaggio intero nel tuo budget.";
const ready = IT_BLOG_POSTS.length >= IT_BLOG_HUB_MIN_POSTS;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/it/blog", languages: { it: "/it/blog", en: "/blog" } },
  robots: ready ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { type: "website", locale: "it_IT", title: TITLE, description: DESCRIPTION, url: "/it/blog" },
};

export default function ItalianBlogIndex() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">Blog di viaggio</h1>
        <p className="text-slate-600">Idee di viaggio low cost, con prezzi aggiornati: poi pianifica tutto il viaggio su Glooconn.</p>
        <p className="text-sm">
          <Link href="/blog" hrefLang="en" className="font-semibold text-brand-700 hover:text-brand-900">
            Read the blog in English →
          </Link>
        </p>
      </header>
      <ul className="space-y-4">
        {IT_BLOG_POSTS.map((post) => {
          const en = englishPostFor(post.slug);
          if (!en) return null;
          return (
            <li key={post.slug}>
              <Link href={`/it/blog/${post.slug}`} className="block overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:border-brand-700">
                <Photo photo={PHOTOS[en.photo]} credit={false} />
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{post.tags.slice(0, 2).join(" · ")}</p>
                  <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{post.title}</h2>
                  <p className="mt-2 text-slate-600">{post.description}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    {postDateIt(en.published)} · {post.readMinutes} min di lettura
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
