import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

// A plain list of dates and titles, used on the home page and the blog index.
export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted">nothing here yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {posts.map((post) => (
        <li key={post.slug} className="flex flex-col sm:flex-row sm:gap-6">
          <time dateTime={post.dateTime} className="shrink-0 text-muted tabular-nums sm:w-36">
            {post.date}
          </time>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}
