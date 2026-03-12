import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getAllSlugs } from "@/lib/api";
import { RichTextRenderer } from "@/components/RichTextRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export const revalidate = 60;

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedDate,
      images: post.coverImage ? [{ url: post.coverImage.url }] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Button variant="ghost" size="sm" className="-ml-2 mb-8" asChild>
        <Link href="/blog">← Back to Blog</Link>
      </Button>

      <header className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Badge variant="secondary">{formatDate(post.publishedDate)}</Badge>
        </div>
        <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-lg leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        )}
      </header>

      {post.coverImage && (
        <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={post.coverImage.url}
            alt={post.coverImage.title || post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      )}

      <article>
        <RichTextRenderer document={post.content} />
      </article>

      <div className="mt-16 border-t pt-8">
        <Button variant="outline" asChild>
          <Link href="/blog">← All Posts</Link>
        </Button>
      </div>
    </div>
  );
}
