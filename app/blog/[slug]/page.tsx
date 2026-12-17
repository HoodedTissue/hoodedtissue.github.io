import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { mdxComponents } from "../../components/mdxcomponents";

// With `output: "export"`, every post page is generated at build time from this list.
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug((await params).slug);
  if (!post) notFound();

  const { Content } = post;

  return (
    <article>
      <header className="mb-8">
        <h1 className="font-serif text-3xl">{post.title}</h1>
        <time dateTime={post.dateTime} className="text-sm text-muted">
          {post.date}
        </time>
      </header>
      <div className="prose prose-site max-w-none">
        <Content components={mdxComponents} />
      </div>
    </article>
  );
}
