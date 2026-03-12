import { Suspense } from "react";
import type { Metadata } from "next";
import { getPosts } from "@/lib/api";
import { BlogCard } from "@/components/BlogCard";
import { BlogCardSkeleton } from "@/components/BlogCardSkeleton";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "All blog posts — insights on tech, design, and building things.",
};

async function PostGrid() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-16 text-center text-muted-foreground">
        <p className="mb-2 text-xl font-medium">No posts yet</p>
        <p className="text-sm">Check back soon — content is on its way.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function PostGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <BlogCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default function BlogListPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <Badge variant="secondary" className="mb-3">
          All Posts
        </Badge>
        <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
          The Blog
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Explore all our articles on technology, design, and the craft of
          building meaningful products.
        </p>
      </div>

      <Suspense fallback={<PostGridSkeleton />}>
        <PostGrid />
      </Suspense>
    </div>
  );
}
