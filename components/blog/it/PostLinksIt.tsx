import Link from "next/link";
import { relatedRoutesForPost } from "@/lib/blog/related";
import { englishPostFor, otherItPosts, postDateIt } from "@/lib/blog/it/posts";

/** Milestone 95 — end of an Italian blog post: flight routes to the places in it, and more Italian posts to read. */
export function PostLinksIt({ slug }: { slug: string }) {
  const en = englishPostFor(slug);
  const routes = en ? relatedRoutesForPost(en) : [];
  const more = otherItPosts(slug);
  if (routes.length === 0 && more.length === 0) return null;
  return (
    <aside className="mt-12 space-y-8 border-t border-slate-200 pt-8">
      {routes.length > 0 && (
        <section aria-labelledby="post-routes" className="space-y-3">
          <h2 id="post-routes" className="text-xl font-bold text-slate-900">
            Voli economici per i luoghi di questa guida
          </h2>
          <ul className="flex flex-wrap gap-2">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/flights/${r.slug}`}
                  className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-brand-700 hover:text-brand-700"
                >
                  Voli da {r.from.name} a {r.to.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {more.length > 0 && (
        <section aria-labelledby="more-posts" className="space-y-3">
          <h2 id="more-posts" className="text-xl font-bold text-slate-900">
            Altre idee di viaggio
          </h2>
          <ul className="space-y-2">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/it/blog/${p.slug}`} className="font-semibold text-brand-700 hover:text-brand-900">
                  {p.title}
                </Link>
                <span className="ml-2 text-xs text-slate-500">{postDateIt(englishPostFor(p.slug)?.published ?? "2026-01-01")}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}
