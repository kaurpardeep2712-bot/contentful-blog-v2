import {
  documentToReactComponents,
  type Options,
} from "@contentful/rich-text-react-renderer";
import { BLOCKS, INLINES, MARKS } from "@contentful/rich-text-types";
import type { Document, Block, Inline } from "@contentful/rich-text-types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface RichTextRendererProps {
  document: Document;
}

const renderOptions: Options = {
  renderMark: {
    [MARKS.BOLD]: (text) => (
      <strong className="font-semibold">{text}</strong>
    ),
    [MARKS.ITALIC]: (text) => <em className="italic">{text}</em>,
    [MARKS.CODE]: (text) => (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
        {text}
      </code>
    ),
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node, children) => (
      <p className="mb-4 leading-7 text-foreground/90">{children}</p>
    ),
    [BLOCKS.HEADING_1]: (_node, children) => (
      <h1 className="mb-4 mt-8 text-3xl font-bold tracking-tight">
        {children}
      </h1>
    ),
    [BLOCKS.HEADING_2]: (_node, children) => (
      <h2 className="mb-3 mt-6 text-2xl font-bold tracking-tight">
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (_node, children) => (
      <h3 className="mb-2 mt-4 text-xl font-semibold">{children}</h3>
    ),
    [BLOCKS.UL_LIST]: (_node, children) => (
      <ul className="mb-4 ml-6 list-disc space-y-1">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (_node, children) => (
      <ol className="mb-4 ml-6 list-decimal space-y-1">{children}</ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node, children) => (
      <li className="leading-7">{children}</li>
    ),
    [BLOCKS.QUOTE]: (_node, children) => (
      <blockquote className="mb-4 border-l-4 border-primary pl-4 italic text-muted-foreground">
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => <hr className="my-6 border-border" />,
    [BLOCKS.EMBEDDED_ASSET]: (node: Block | Inline) => {
      const target = (node as Block).data?.target;
      if (!target?.fields?.file) return null;

      const fileUrl = target.fields.file.url as string;
      const title = (target.fields.title as string) ?? "";
      const details = target.fields.file.details as {
        image?: { width: number; height: number };
      };

      return (
        <div className="my-6 overflow-hidden rounded-lg">
          <Image
            src={`https:${fileUrl}`}
            alt={title}
            width={details?.image?.width ?? 800}
            height={details?.image?.height ?? 600}
            className="w-full object-cover"
          />
          {title && (
            <p className="mt-2 text-center text-sm text-muted-foreground">
              {title}
            </p>
          )}
        </div>
      );
    },
    [INLINES.HYPERLINK]: (node: Block | Inline, children) => {
      const uri = (node as Inline).data?.uri as string;
      const isExternal = uri?.startsWith("http");
      return (
        <Link
          href={uri}
          className="text-primary underline underline-offset-4 hover:text-primary/80"
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </Link>
      );
    },
  },
};

export function RichTextRenderer({ document }: RichTextRendererProps) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {documentToReactComponents(document, renderOptions)}
    </div>
  );
}
