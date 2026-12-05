import type { Metadata } from "next";
import { allPosts } from "content-collections";
import { DATA } from "@/data/me";
import { BLOG_PAGE_SIZE, getLocalizedPostGroups, getPostPreviews } from "@/lib/blog";
import { normalizePage } from "@/lib/pagination";
import { BlogPageClient } from "./blog-page-client";

type BlogPageProps = { searchParams: Promise<{ page?: string | string[] }> };

const previews = getPostPreviews(getLocalizedPostGroups(allPosts));
const description = "Articles by Younes Ait-Talb on frontend engineering, TypeScript, APIs, and software development.";

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const { page } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(previews.length / BLOG_PAGE_SIZE));
  const currentPage = normalizePage(typeof page === "string" ? page : undefined, totalPages);
  const canonical = currentPage > 1 ? `/blog?page=${currentPage}` : "/blog";

  return {
    title: "Blog",
    description,
    alternates: { canonical },
    openGraph: { title: "Blog", description, url: canonical, siteName: DATA.name, locale: "en_US", type: "website" },
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { page } = await searchParams;
  return <BlogPageClient groups={previews} pageParam={typeof page === "string" ? page : undefined} />;
}
