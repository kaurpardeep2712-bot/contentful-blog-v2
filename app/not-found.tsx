import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-32 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        404
      </p>
      <h1 className="mb-4 text-4xl font-bold tracking-tight">
        Page not found
      </h1>
      <p className="mx-auto mb-8 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        removed.
      </p>
      <div className="flex justify-center gap-3">
        <Button asChild>
          <Link href="/blog">Browse All Posts</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
