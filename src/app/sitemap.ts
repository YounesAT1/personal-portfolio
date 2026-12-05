import type { MetadataRoute } from "next";
import { allPosts } from "content-collections";
import { DATA } from "@/data/me";
import { getLocalizedPostGroups, getPostModifiedDate } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: DATA.url },
    { url: `${DATA.url}/blog` },
    ...getLocalizedPostGroups(allPosts).map(({ slug, en }) => ({
      url: `${DATA.url}/blog/${slug}`,
      lastModified: getPostModifiedDate(en),
    })),
  ];
}
