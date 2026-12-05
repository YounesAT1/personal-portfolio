import { allPosts } from "content-collections";
import { resolveImageUrl } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DATA } from "@/data/me";
import {
  getLocalizedPostGroup,
  getLocalizedPostGroups,
  getPostPreviews,
  getPostLanguage,
  getPostModifiedDate,
  getPostSlug,
} from "@/lib/blog";
import { MDXContent } from "@content-collections/mdx/react";
import { mdxComponents } from "@/mdx-components";
import { BlogPostClient } from "./blog-post-client";

export async function generateStaticParams() {
  return allPosts
    .filter((post) => getPostLanguage(post) === "en")
    .map((post) => ({
      slug: getPostSlug(post),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = getLocalizedPostGroup(slug, allPosts)?.en;

  if (!post) {
    return undefined;
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post;
  const resolvedImage = resolveImageUrl(DATA.url, image);

  return {
    alternates: { canonical: `/blog/${slug}` },
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      modifiedTime: getPostModifiedDate(post),
      siteName: DATA.name,
      locale: "en_US",
      url: `${DATA.url}/blog/${slug}`,
      ...(resolvedImage && {
        images: [{ url: resolvedImage }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(resolvedImage && {
        images: [resolvedImage],
      }),
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const groups = getLocalizedPostGroups(allPosts);
  const currentGroup = getLocalizedPostGroup(slug, allPosts);

  if (!currentGroup) {
    notFound();
  }

  const post = currentGroup.en;
  const resolvedImage = resolveImageUrl(DATA.url, post.image);

  const jsonLdContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    inLanguage: "en",
    datePublished: post.publishedAt,
    dateModified: getPostModifiedDate(post),
    description: post.summary,
    image: resolvedImage ?? `${DATA.url}/blog/${slug}/opengraph-image`,
    url: `${DATA.url}/blog/${slug}`,
    author: {
      "@type": "Person",
      name: DATA.name,
      url: DATA.url,
    },
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: jsonLdContent,
        }}
      />
      <BlogPostClient
        slug={slug}
        groups={getPostPreviews(groups)}
        englishContent={<MDXContent code={post.mdx} components={mdxComponents} />}
        frenchContent={currentGroup.fr && <MDXContent code={currentGroup.fr.mdx} components={mdxComponents} />}
        englishGallery={post.gallery}
        frenchGallery={currentGroup.fr?.gallery}
      />
    </>
  );
}
