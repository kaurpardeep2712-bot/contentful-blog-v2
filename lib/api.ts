import { contentfulClient } from "./contentful";
import type { BlogPost, BlogPostPreview, CoverImage } from "@/types/blog";
import { BLOCKS } from "@contentful/rich-text-types";
import type { Document } from "@contentful/rich-text-types";
import type { Asset, EntrySkeletonType, EntriesQueries } from "contentful";

// ─── Mock data (used when env vars are missing/placeholder) ───────────────

const isMockMode =
  !process.env.CONTENTFUL_SPACE_ID ||
  !process.env.CONTENTFUL_ACCESS_TOKEN ||
  process.env.CONTENTFUL_SPACE_ID.includes("your_") ||
  process.env.CONTENTFUL_ACCESS_TOKEN.includes("your_");

const mockDocument: Document = {
  nodeType: BLOCKS.DOCUMENT,
  data: {},
  content: [
    {
      nodeType: BLOCKS.PARAGRAPH,
      content: [
        {
          nodeType: "text",
          value:
            "This is a placeholder blog post. Replace your Contentful credentials in .env.local to fetch real content.",
          marks: [],
          data: {},
        },
      ],
      data: {},
    },
  ],
};

const mockPost: BlogPost = {
  id: "mock-1",
  title: "Welcome to your blog",
  slug: "welcome",
  excerpt:
    "Add your Contentful credentials to .env.local to see your real posts here.",
  content: mockDocument,
  coverImage: {
    url: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1400&q=80",
    title: "Placeholder image",
    width: 1400,
    height: 800,
  },
  publishedDate: new Date().toISOString(),
};

const mockPostsPreview: BlogPostPreview[] = [
  {
    id: mockPost.id,
    title: mockPost.title,
    slug: mockPost.slug,
    excerpt: mockPost.excerpt,
    coverImage: mockPost.coverImage,
    publishedDate: mockPost.publishedDate,
  },
];

// ─── Raw Contentful field shape ────────────────────────────────────────────

interface BlogPostFields {
  title: EntrySkeletonType["fields"] & string;
  slug: string;
  excerpt: string;
  content: Document;
  coverImage: Asset;
  publishedDate: string;
}

type BlogPostSkeleton = {
  contentTypeId: "blogPost";
  fields: {
    title: string;
    slug: string;
    excerpt: string;
    content: Document;
    coverImage: Asset;
    publishedDate: string;
  };
};

// ─── Mappers ───────────────────────────────────────────────────────────────

function mapCoverImage(asset: Asset | undefined): CoverImage | null {
  if (!asset?.fields?.file) return null;

  const file = asset.fields.file as {
    url: string;
    details?: { image?: { width: number; height: number } };
  };

  return {
    url: `https:${file.url as string}`,
    title: (asset.fields.title as string) ?? "",
    width: (file.details?.image?.width) ?? 1200,
    height: (file.details?.image?.height) ?? 630,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToBlogPost(entry: any): BlogPost {
  const f = entry.fields as BlogPostSkeleton["fields"];
  return {
    id: entry.sys.id as string,
    title: f.title,
    slug: f.slug,
    excerpt: f.excerpt ?? "",
    content: f.content,
    coverImage: mapCoverImage(f.coverImage),
    publishedDate: f.publishedDate,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToBlogPostPreview(entry: any): BlogPostPreview {
  const full = mapToBlogPost(entry);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, ...preview } = full;
  return preview;
}

// ─── Public API ────────────────────────────────────────────────────────────

/** Helper that wraps Contentful calls so the build doesn't crash when the API is unreachable. */
async function safeGetEntries(query: any): Promise<{ items: any[] }> {
  if (isMockMode) {
    return { items: [] };
  }

  try {
    return await contentfulClient.getEntries(query);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[Contentful] fetch failed:", error);
    return { items: [] };
  }
}

/** Fetch all blog posts, newest first. */
export async function getPosts(): Promise<BlogPostPreview[]> {
  if (isMockMode) return mockPostsPreview;

  const res = await safeGetEntries({
    content_type: "blogPost",
    order: ["-fields.publishedDate"],
  } as EntriesQueries<BlogPostSkeleton, undefined>);

  return res.items.map(mapToBlogPostPreview);
}

/** Fetch the latest N blog posts for the home page. */
export async function getLatestPosts(limit = 3): Promise<BlogPostPreview[]> {
  if (isMockMode) return mockPostsPreview.slice(0, limit);

  const res = await safeGetEntries({
    content_type: "blogPost",
    order: ["-fields.publishedDate"],
    limit,
  } as EntriesQueries<BlogPostSkeleton, undefined>);

  return res.items.map(mapToBlogPostPreview);
}

/** Fetch a single blog post by slug. Returns null if not found. */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (isMockMode) {
    return slug === mockPost.slug ? mockPost : null;
  }

  const res = await safeGetEntries({
    content_type: "blogPost",
    "fields.slug": slug,
    limit: 1,
  } as EntriesQueries<BlogPostSkeleton, undefined>);

  if (res.items.length === 0) return null;
  return mapToBlogPost(res.items[0]);
}

/** Return all slugs — used for generateStaticParams. */
export async function getAllSlugs(): Promise<string[]> {
  if (isMockMode) return mockPostsPreview.map((p) => p.slug);

  const res = await safeGetEntries({
    content_type: "blogPost",
    select: ["fields.slug"],
  } as EntriesQueries<BlogPostSkeleton, undefined>);

  return res.items.map((item) => (item.fields as { slug: string }).slug);
}
