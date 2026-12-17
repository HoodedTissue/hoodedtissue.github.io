import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import rehypePrettyCode from "rehype-pretty-code";
import { z } from "zod";
import type { MDXContent } from "mdx/types";

const postsDirectory = path.join(process.cwd(), "content/blog");

// Posts can be plain Markdown (.md) or MDX (.mdx, Markdown that can also
// contain React components). Both go through the same pipeline below.
const POST_EXTENSIONS = [".md", ".mdx"];

/*
  Every post's frontmatter is checked against this schema at build time.
  A missing title or a date like "2026-13-45" fails `next build` with a clear
  message, instead of quietly rendering "Invalid Date" on the live site.
*/
const frontmatterSchema = z.object({
  title: z.string().min(1),
  date: z.coerce.date(),
  summary: z.string().optional(),
  draft: z.boolean().default(false),
});

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // "July 23, 2026", for display
  dateTime: string; // "2026-07-23", for the <time> element
  summary?: string;
}

export interface Post extends PostMeta {
  Content: MDXContent;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

function postFiles(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => POST_EXTENSIONS.includes(path.extname(filename)));
}

function readPost(filename: string) {
  const slug = path.basename(filename, path.extname(filename));
  const fullPath = path.join(postsDirectory, filename);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/blog/${filename}:\n${z.prettifyError(parsed.error)}`,
    );
  }

  const { title, date, summary, draft } = parsed.data;
  const meta: PostMeta = {
    slug,
    title,
    date: dateFormatter.format(date),
    dateTime: date.toISOString().slice(0, 10),
    summary,
  };

  return { meta, draft, content, fullPath };
}

function publishedPosts() {
  return postFiles()
    .map(readPost)
    .filter((post) => !post.draft);
}

export function getAllPostsMeta(): PostMeta[] {
  return publishedPosts()
    .map((post) => post.meta)
    .sort((a, b) => (a.dateTime < b.dateTime ? 1 : -1));
}

export function getAllSlugs(): string[] {
  return publishedPosts().map((post) => post.meta.slug);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const post = publishedPosts().find((p) => p.meta.slug === slug);
  if (!post) return undefined;

  /*
    Compile the post into a React component at build time. Passing the file
    path lets MDX tell .md (plain Markdown) from .mdx. rehype-pretty-code runs
    Shiki on code blocks, so highlighting is baked into the HTML and no
    highlighting JavaScript is sent to the reader.
  */
  const { default: Content } = await evaluate(
    { value: post.content, path: post.fullPath },
    {
      ...runtime,
      format: "detect",
      rehypePlugins: [
        [
          rehypePrettyCode,
          { theme: { light: "github-light", dark: "github-dark" }, keepBackground: false },
        ],
      ],
    },
  );

  return { ...post.meta, Content };
}
