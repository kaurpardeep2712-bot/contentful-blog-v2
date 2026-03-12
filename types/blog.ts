import type { Document } from "@contentful/rich-text-types";

export interface CoverImage {
  url: string;
  title: string;
  width: number;
  height: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Document;
  coverImage: CoverImage | null;
  publishedDate: string;
}

export type BlogPostPreview = Omit<BlogPost, "content">;
