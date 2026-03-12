"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-32 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-destructive">
        Something went wrong
      </p>
      <h1 className="mb-4 text-3xl font-bold tracking-tight">
        An unexpected error occurred
      </h1>
      <p className="mx-auto mb-2 max-w-md text-muted-foreground">
        {error.message || "Please try again or return home."}
      </p>
      {error.digest && (
        <p className="mb-8 text-xs text-muted-foreground">
          Error ID: {error.digest}
        </p>
      )}
      <div className="flex justify-center gap-3">
        <Button onClick={reset}>Try Again</Button>
        <Button variant="outline" asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
