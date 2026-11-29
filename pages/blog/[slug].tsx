import { defaultComponents } from "@takazudo/zfb";
import type { PathsContext, StaticPropsContext } from "@takazudo/zfb/content";

import Note from "../../components/note";
import DefaultLayout from "../../layouts/default";
import type { BlogEntry, BlogFrontmatter, PreparedPost } from "../../lib/types";

/**
 * Per-post route. `paths()` reads only metadata — one list of the `blog`
 * collection — to expand the dynamic `[slug]` segment into one concrete
 * route per entry. `id` is the collection-relative path without its
 * extension; these posts are flat, so it is the URL slug.
 */
export async function paths({ content }: PathsContext) {
  const posts = await content.list<"blog", BlogFrontmatter>("blog");
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

/**
 * Page-data step for this one route. Preparing here means only this post's
 * body is compiled. Must return `{ props }`.
 */
export async function getStaticProps({ content, props }: StaticPropsContext) {
  const { post } = props as { post: BlogEntry };
  const prepared: PreparedPost = await content.prepare<BlogFrontmatter>(post.ref);
  return { props: { prepared } };
}

type Props = {
  post: BlogEntry;
  prepared: PreparedPost;
};

export default function BlogPostPage({ post, prepared }: Props) {
  const tags = post.data.tags ?? [];
  return (
    <DefaultLayout title={post.data.title}>
      <article>
        <header class="post-header">
          <h1>{post.data.title}</h1>
          <p class="post-meta">
            <time datetime={post.data.date}>{post.data.date}</time>
          </p>
        </header>
        <div class="prose">
          {/*
            Body rendering. `prepared.Content` is a synchronous component.
            Rendering `<prepared.Content components={...} />` passes element
            overrides into the compiled markdown:

            - `defaultComponents` from `zfb` — the htmlOverrides convention
              (passthroughs for `<p>`, `<a>`, headings, lists, etc.). Spread
              first so individual overrides on the right win on key collisions.
            - `Note` — a custom JSX component used inside the MDX post
              (`content/blog/hello-zfb.mdx`). MDX resolves `<Note>` against
              this map, which is what makes `<Note title="…">…</Note>` in
              the post body actually render.

            Outside the production renderer (unit tests, dev sandboxes),
            a compiled entry that does not parse falls back to a
            `<pre data-zfb-content-fallback>` block printing the raw body.
          */}
          <prepared.Content components={{ ...defaultComponents, Note }} />
        </div>
        {tags.length > 0 ? (
          <ul class="tag-list">
            {tags.map((tag) => (
              <li key={tag}>
                <a href={`/tags/${encodeURIComponent(tag)}`}>#{tag}</a>
              </li>
            ))}
          </ul>
        ) : null}
        <a class="back-link" href="/">
          ← Back home
        </a>
      </article>
    </DefaultLayout>
  );
}
