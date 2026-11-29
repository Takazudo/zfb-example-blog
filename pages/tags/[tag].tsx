import type { PathsContext } from "@takazudo/zfb/content";

import DefaultLayout from "../../layouts/default";
import type { BlogEntry, BlogFrontmatter } from "../../lib/types";

/**
 * One static page per unique tag. The renderer evaluates `paths()` once,
 * collects every tag mentioned across the collection, and emits a route for
 * each. Metadata only — tag pages do not render post bodies.
 */
export async function paths({ content }: PathsContext) {
  const posts = await content.list<"blog", BlogFrontmatter>("blog");
  const byTag = new Map<string, BlogEntry[]>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      const bucket = byTag.get(tag) ?? [];
      bucket.push(post);
      byTag.set(tag, bucket);
    }
  }
  return Array.from(byTag.entries()).map(([tag, group]) => {
    // `list` returns a frozen array. Sort a copy — see pages/index.tsx.
    const sorted = [...group].sort((a, b) => b.data.date.localeCompare(a.data.date));
    return {
      params: { tag },
      props: { tag, posts: sorted },
    };
  });
}

type Props = {
  tag: string;
  posts: BlogEntry[];
};

export default function TagPage({ tag, posts }: Props) {
  return (
    <DefaultLayout title={`#${tag}`}>
      <header class="page-hero">
        <h1>
          Posts tagged <code>#{tag}</code>
        </h1>
      </header>
      <ul class="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            <a href={`/blog/${post.id}`}>{post.data.title}</a>
            <div class="post-meta">
              <time datetime={post.data.date}>{post.data.date}</time>
            </div>
          </li>
        ))}
      </ul>
      <a class="back-link" href="/">
        ← Back home
      </a>
    </DefaultLayout>
  );
}
