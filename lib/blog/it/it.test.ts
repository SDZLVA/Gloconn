import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { IT_BLOG_POSTS, englishPostFor, findItPost, otherItPosts, postDateIt } from "@/lib/blog/it/posts";

const ROOT = process.env.REPO_ROOT ?? process.cwd();
// .tsx files cannot be imported by the node test runner, so the registries are checked as text.
const itRegistry = readFileSync(join(ROOT, "components/blog/it/registry.tsx"), "utf8");
const enRegistry = readFileSync(join(ROOT, "components/blog/registry.tsx"), "utf8");
const itRegistrySlugs = [...itRegistry.matchAll(/^\s*"([a-z0-9-]+)":\s*\{/gm)].map((m) => m[1]);

test("every Italian post has an English post, a body and valid metadata", () => {
  assert.ok(IT_BLOG_POSTS.length >= 1);
  const slugs = new Set<string>();
  for (const it of IT_BLOG_POSTS) {
    assert.ok(!slugs.has(it.slug), `duplicate ${it.slug}`);
    slugs.add(it.slug);
    const en = englishPostFor(it.slug);
    assert.ok(en, `${it.slug}: no English post`);
    assert.ok(enRegistry.includes(`"${it.slug}"`), `${it.slug}: English body missing`);
    assert.ok(itRegistrySlugs.includes(it.slug), `${it.slug}: Italian body missing`);
    assert.ok(it.description.length <= 160, `${it.slug}: description ${it.description.length}`);
    assert.ok(it.description.length >= 80, `${it.slug}: description too short`);
    assert.ok(it.title.length >= 20 && it.title !== en.title, `${it.slug}: title`);
    assert.ok(it.tags.length >= 2, `${it.slug}: tags`);
    assert.equal(it.readMinutes, en.readMinutes, `${it.slug}: readMinutes differs from English`);
  }
  for (const slug of itRegistrySlugs) assert.ok(findItPost(slug), `${slug}: body without metadata`);
});

test("Italian blog text has no em or en dashes (ranges are written X-Y)", () => {
  for (const it of IT_BLOG_POSTS) assert.ok(!/[–—]/.test(`${it.title} ${it.description} ${it.tags.join(" ")}`), it.slug);
  const dir = join(ROOT, "components/blog/it");
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".tsx") && n !== "registry.tsx" && n !== "PostLinksIt.tsx")) {
    const src = readFileSync(join(dir, f), "utf8");
    assert.ok(!/[–—]/.test(src), `${f} has a dash character`);
  }
});

test("postDateIt and otherItPosts", () => {
  assert.equal(postDateIt("2026-12-04"), "4 dicembre 2026");
  assert.equal(postDateIt("2027-01-17"), "17 gennaio 2027");
  for (const it of IT_BLOG_POSTS) assert.ok(otherItPosts(it.slug).every((p) => p.slug !== it.slug));
});
