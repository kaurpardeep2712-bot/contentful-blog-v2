import Link from "next/link";
import { getLatestPosts } from "@/lib/api";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export default async function HomePage() {
  const latestPosts = await getLatestPosts(3);

  return (
    <div className="container mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="py-20 text-center md:py-28">
        <Badge variant="secondary" className="mb-4">
          ✦ Welcome to Insight
        </Badge>
        <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Ideas worth reading,
          <br />
          stories worth sharing.
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          A curated space for deep dives into technology, design, and the craft
          of building things that matter. Published fresh, powered by
          Contentful.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/blog">Browse All Posts</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#latest">Latest Posts ↓</Link>
          </Button>
        </div>
      </section>

      {/* Latest Posts */}
      <section id="latest" className="pb-20">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Latest Posts</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blog">View all →</Link>
          </Button>
        </div>

        {latestPosts.length === 0 ? (
          <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
            <p className="text-lg">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
