import type { Metadata } from "next";
import { notFound } from "next/navigation";
import pages from "../../content/pages.json";

type PageEntry = { slug: string; name: string; heading: string; body: string[] };

function findPage(slug: string): PageEntry | undefined {
  return (pages as PageEntry[]).find((page) => page.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return { title: page.name };
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = findPage((await params).slug);
  if (!page) notFound();
  return (
    <article>
      <h1>{page.heading}</h1>
      {page.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}
