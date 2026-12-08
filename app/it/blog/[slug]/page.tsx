import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { PostLinksIt } from "@/components/blog/it/PostLinksIt";
import { IT_POSTS } from "@/components/blog/it/registry";
import { JsonLd } from "@/components/seo/JsonLd";
import { IT_BLOG_POSTS, englishPostFor, findItPost, postDateIt } from "@/lib/blog/it/posts";
import { photoUrl } from "@/lib/blog/photos";
import { getAppConfig } from "@/lib/config";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";

/** Milestone 95 — one Italian blog post. Same slug, photo, date and live price boxes as the English post. */

export const revalidate = 43200;
export const dynamicParams = false;

export function generateStaticParams() {
  return IT_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

const shareImage = (photo: keyof typeof PHOTOS) => photoUrl(PHOTOS[photo].id, 1200, 630);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const it = findItPost(slug);
  const en = englishPostFor(slug);
  if (!it || !en) return {};
  const path = `/it/blog/${slug}`;
  return {
    title: it.title,
    description: it.description,
    alternates: { canonical: path, languages: { it: path, en: `/blog/${slug}`, "x-default": `/blog/${slug}` } },
    openGraph: {
      type: "article",
      locale: "it_IT",
      title: it.title,
      description: it.description,
      publishedTime: en.published,
      ...(en.updated ? { modifiedTime: en.updated } : {}),
      url: path,
      images: [{ url: shareImage(en.photo), width: 1200, height: 630, alt: PHOTOS[en.photo].alt }],
    },
    twitter: { card: "summary_large_image", title: it.title, description: it.description, images: [shareImage(en.photo)] },
  };
}

export default async function ItalianBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const it = findItPost(slug);
  const en = englishPostFor(slug);
  const entry = IT_POSTS[slug];
  if (!it || !en || !entry) notFound();
  const { Body } = entry;
  const today = new Date().toISOString().slice(0, 10);
  const { siteUrl } = getAppConfig().app;
  const path = `/it/blog/${slug}`;
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd
        data={[
          articleJsonLd(siteUrl, { slug, title: it.title, description: it.description, published: en.published, updated: en.updated, image: shareImage(en.photo) }, { path, lang: "it" }),
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Blog di viaggio", path: "/it/blog" },
            { name: it.title, path },
          ]),
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/it/blog" className="font-semibold text-brand-700 hover:text-brand-900">
          Blog di viaggio
        </Link>
      </nav>
      <header className="mt-3">
        <div className="mb-6 overflow-hidden rounded-3xl shadow-sm">
          <Photo photo={PHOTOS[en.photo]} label="Foto" priority />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-900 sm:text-5xl">{it.title}</h1>
        <p className="mt-3 text-sm text-slate-500">
          Dal team di Glooconn · {postDateIt(en.updated ?? en.published)} · {it.readMinutes} min di lettura
        </p>
        <p className="mt-2 text-sm">
          <Link href={`/blog/${slug}`} hrefLang="en" className="font-semibold text-brand-700 hover:text-brand-900">
            Read this post in English →
          </Link>
        </p>
      </header>
      <div className="mt-8">
        <Body today={today} />
      </div>
      <PostLinksIt slug={slug} />
    </article>
  );
}
