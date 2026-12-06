import type { MetadataRoute } from "next";

const SITE_URL = "https://www.daddieshinor.com";

const WP_URL = (
  process.env.NEXT_PUBLIC_WP_URL ||
  "https://api.daddieshinor.com"
).replace(/\/+$/, "");

export const revalidate = 3600;

type WPPost = {
  slug: string;
  modified?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/tech` },
    { url: `${SITE_URL}/branding` },
    { url: `${SITE_URL}/culture` },
    { url: `${SITE_URL}/life` },
  ];

  const posts: WPPost[] = [];
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page++) {
    const response = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?per_page=100&page=${page}&status=publish&_fields=slug,modified`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(20000),
      }
    );

    if (!response.ok) {
      throw new Error(
        `Sitemap: WordPress returned HTTP ${response.status}`
      );
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid WordPress sitemap response");
    }

    if (page === 1) {
      const pages = Number(
        response.headers.get("X-WP-TotalPages")
      );

      if (!Number.isInteger(pages) || pages < 0) {
        throw new Error("Invalid sitemap pagination");
      }

      totalPages = Math.max(1, pages);
    }

    posts.push(...data);
  }

  const uniquePosts = new Map<string, WPPost>();

  for (const post of posts) {
    if (typeof post?.slug === "string" && post.slug) {
      uniquePosts.set(post.slug, post);
    }
  }

  const articlePages: MetadataRoute.Sitemap =
    Array.from(uniquePosts.values()).map((post) => ({
      url: `${SITE_URL}/essays/${post.slug}`,
      ...(post.modified &&
      !Number.isNaN(Date.parse(post.modified))
        ? { lastModified: new Date(post.modified) }
        : {}),
    }));

  return [...staticPages, ...articlePages];
}