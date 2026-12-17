import type { Metadata } from "next";
import PageTitle from "../components/pagetitle";
import PostList from "../components/postlist";
import { getAllPostsMeta } from "@/lib/posts";

export const metadata: Metadata = { title: "blog" };

export default function BlogIndex() {
  return (
    <>
      <PageTitle>Blog</PageTitle>
      <PostList posts={getAllPostsMeta()} />
    </>
  );
}
