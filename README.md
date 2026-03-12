# Insight Blog — Next.js + Contentful

A production-ready mini marketing site with a blog, built with **Next.js 15 App Router**, **Contentful**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

## Live Demo

> **Deployed URL:** `https://your-project.vercel.app` ← _update after deployment_

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| CMS | Contentful (Delivery API) |
| Styling | Tailwind CSS |
| Components | shadcn/ui (Card, Button, Badge, Skeleton) |
| Images | next/image |
| Hosting | Vercel |

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Contentful

1. Sign up at [contentful.com](https://www.contentful.com) and create a Space
2. Go to **Content model → Add content type**, name it `Blog Post`, API ID: `blogPost`
3. Add these fields:

| Field Name | Field ID | Type | Required |
|---|---|---|---|
| Title | `title` | Short text | ✅ |
| Slug | `slug` | Short text (unique) | ✅ |
| Excerpt | `excerpt` | Long text | |
| Content | `content` | Rich text | |
| Cover Image | `coverImage` | Media | |
| Published Date | `publishedDate` | Date & time | |

4. Create at least **3 blog posts** with all fields filled in
5. Go to **Settings → API Keys** and copy your **Space ID** and **Content Delivery API access token**

> 📸 Add a screenshot of your Contentful model here

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:

```env
CONTENTFUL_SPACE_ID=your_space_id_here
CONTENTFUL_ACCESS_TOKEN=your_delivery_access_token_here
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

1. Push repo to GitHub (public)
2. Go to [vercel.com](https://vercel.com) → **New Project** → import repo
3. Add env vars in **Project Settings → Environment Variables**:
   - `CONTENTFUL_SPACE_ID`
   - `CONTENTFUL_ACCESS_TOKEN`
4. Click **Deploy**

---

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout + Navbar
│   ├── page.tsx                # Home — Hero + latest 3 posts
│   ├── not-found.tsx           # 404 page
│   ├── error.tsx               # Error boundary
│   └── blog/
│       ├── page.tsx            # Blog list
│       └── [slug]/page.tsx     # Blog detail + SEO
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── BlogCard.tsx
│   ├── BlogCardSkeleton.tsx
│   ├── Navbar.tsx
│   └── RichTextRenderer.tsx
├── lib/
│   ├── contentful.ts           # Contentful client (singleton)
│   ├── api.ts                  # getPosts / getPostBySlug / getLatestPosts
│   └── utils.ts
└── types/
    └── blog.ts                 # BlogPost, BlogPostPreview
```

---

## Features

- [x] Home — Hero, CTA, latest 3 posts from Contentful
- [x] Blog list — responsive grid, Suspense loading, empty state
- [x] Blog detail — cover image, rich text, 404, ISR, SEO metadata
- [x] Custom rich text renderers (headings, blockquotes, embedded images, links)
- [x] shadcn/ui: Card, Button, Badge, Skeleton
- [x] Typed data layer — components never import Contentful SDK
- [x] ISR with `revalidate = 60`
- [x] Error boundary + 404 page
