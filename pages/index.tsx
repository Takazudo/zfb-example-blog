import type { StaticPropsContext } from "@takazudo/zfb/content";

import DefaultLayout from "../layouts/default";
import type { BlogEntry, BlogFrontmatter } from "../lib/types";

/**
 * The homepage lists every post in the `blog` collection, newest first. We
 * intentionally do not paginate here — pagination is shown on
 * `/blog/page/[page]` so each route demonstrates exactly one concept.
 *
 * `getStaticProps` reads metadata only. No post body is prepared.
 */
export async function getStaticProps({ content }: StaticPropsContext) {
  const posts = await content.list<"blog", BlogFrontmatter>("blog");
  // `list` returns a frozen array. Sort a copy so this route cannot
  // reorder the collection for anyone else.
  const sorted = [...posts].sort((a, b) => b.data.date.localeCompare(a.data.date));
  return { props: { posts: sorted } };
}

type Props = {
  posts: BlogEntry[];
};

export default function HomePage({ posts }: Props) {
  return (
    <DefaultLayout title="basic-blog · zfb example">
      <header class="page-hero">
        <h1>basic-blog</h1>
        <p>
          A minimal, real zfb site. Every file under this directory maps onto a single concept in
          the docs — routing, content collections, islands, and shared layout.
        </p>
      </header>
      <h2 class="section-label">Recent posts</h2>
      <ul class="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            <a href={`/blog/${post.id}`}>{post.data.title}</a>
            <div class="post-meta">
              <time datetime={post.data.date}>{post.data.date}</time>
              {post.data.description ? <> · {post.data.description}</> : null}
            </div>
          </li>
        ))}
      </ul>
    </DefaultLayout>
  );
}
