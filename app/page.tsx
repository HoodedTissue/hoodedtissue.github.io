import Link from "next/link";
import PageTitle from "./components/pagetitle";
import PostList from "./components/postlist";
import { getAllPostsMeta } from "@/lib/posts";

export default function Home() {
  const recentPosts = getAllPostsMeta().slice(0, 5);

  return (
    <>
      <PageTitle>Hello</PageTitle>
      <div className="space-y-4">
        <p>
          i&apos;m currently an undergraduate student planning on pursuing a degree in
          linguistics &amp; computer science.
        </p>
        <p>
          this site is here to showcase my interests. in my free time, i enjoy learning
          languages, reading, and traveling.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Recent posts</h2>
        <PostList posts={recentPosts} />
        {recentPosts.length > 0 && (
          <p className="mt-3">
            <Link href="/blog">all posts</Link>
          </p>
        )}
      </section>
    </>
  );
}
