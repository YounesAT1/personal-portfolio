import type { Post } from "content-collections";

export type BlogLanguage = "en" | "fr";

type PostPreview = Pick<Post, "title" | "publishedAt">;

export type LocalizedPostGroup<T extends PostPreview = Post> = {
  slug: string;
  en: T;
  fr?: T;
};

const FRENCH_CONTENT_PREFIX = "fr/";

function normalizeContentPath(path: string) {
  return path.replace(/\\/g, "/");
}

export function getPostSlug(post: Post) {
  return normalizeContentPath(post._meta.path)
    .replace(/^fr\//, "")
    .replace(/\.mdx$/, "");
}

export function getPostLanguage(post: Post): BlogLanguage {
  return normalizeContentPath(post._meta.path).startsWith(FRENCH_CONTENT_PREFIX)
    ? "fr"
    : "en";
}

export function getActivePost<T extends PostPreview>(
  group: LocalizedPostGroup<T>,
  language: BlogLanguage,
) {
  return language === "fr" ? (group.fr ?? group.en) : group.en;
}

export function getLocalizedPostGroups(posts: Post[]) {
  const groups = new Map<
    string,
    Partial<LocalizedPostGroup> & { slug: string }
  >();

  for (const post of posts) {
    const slug = getPostSlug(post);
    const language = getPostLanguage(post);
    const group = groups.get(slug) ?? { slug };

    group[language] = post;
    groups.set(slug, group);
  }

  return Array.from(groups.values()).filter(
    (group): group is LocalizedPostGroup => Boolean(group.en),
  );
}

export function sortLocalizedPostGroups<T extends PostPreview>(
  groups: LocalizedPostGroup<T>[],
  language: BlogLanguage,
) {
  return [...groups].sort((a, b) => {
    const aPost = getActivePost(a, language);
    const bPost = getActivePost(b, language);

    return Date.parse(bPost.publishedAt) - Date.parse(aPost.publishedAt);
  });
}

export function getLocalizedPostGroup(slug: string, posts: Post[]) {
  return getLocalizedPostGroups(posts).find((group) => group.slug === slug);
}

export const BLOG_PAGE_SIZE = 10;

export function getPostPreviews(groups: LocalizedPostGroup[]) {
  const preview = ({ title, publishedAt }: Post): PostPreview => ({ title, publishedAt });

  return groups.map(({ slug, en, fr }) => ({
    slug,
    en: preview(en),
    fr: fr && preview(fr),
  }));
}

export function getPostModifiedDate(post: Post) {
  return post.updatedAt && Date.parse(post.updatedAt) >= Date.parse(post.publishedAt)
    ? post.updatedAt
    : post.publishedAt;
}
