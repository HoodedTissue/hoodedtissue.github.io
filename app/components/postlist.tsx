import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

// Bear Blog's post list: the date in muted text, then the title as a link.
export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted">nothing here yet.</p>;
  }

  return (
    <ul className="space-y-1.5">
      {posts.map((post) => (
        <li key={post.slug} className="flex flex-col sm:flex-row sm:gap-4">
          <time dateTime={post.dateTime} className="shrink-0 whitespace-nowrap text-muted tabular-nums sm:w-36">
            {post.date}
          </time>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}
