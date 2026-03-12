import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Insight Blog",
    default: "Insight Blog",
  },
  description: "A modern blog powered by Contentful and Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="mt-16 border-t py-8">
          <div className="container mx-auto max-w-5xl px-4 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Insight Blog · Powered by{" "}
            <a
              href="https://www.contentful.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              Contentful
            </a>{" "}
            &amp;{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              Next.js
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
