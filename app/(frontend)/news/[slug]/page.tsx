import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { getNewsPost, getNewsPosts, type NewsBlock } from "@/lib/news";
import { withBasePath } from "@/lib/base-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getNewsPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: post.image ? { images: [withBasePath(post.image.src)] } : undefined,
  };
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Block({ block }: { block: NewsBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 text-[1.35rem]">{block.text}</h2>;
    case "p":
      return <p className="mt-4 text-[1rem] leading-relaxed text-[var(--norah-text-subtle)]">{block.text}</p>;
    case "list":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[1rem] leading-relaxed text-[var(--norah-text-subtle)]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "gallery":
      return (
        <figure className="mt-6">
          <div className="flex flex-wrap items-end gap-3">
            {block.images.map((image) => (
              <img
                key={image.src}
                src={withBasePath(image.src)}
                alt={image.alt}
                loading="lazy"
                className="h-56 w-auto rounded-[12px] border border-[var(--norah-border)] sm:h-64"
              />
            ))}
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-[0.85rem] text-[var(--norah-text-subtle)]">{block.caption}</figcaption>
          )}
        </figure>
      );
    case "image":
      return (
        <figure className={`mt-6 ${block.portrait ? "max-w-sm" : block.medium ? "max-w-xl" : ""}`}>
          <img
            src={withBasePath(block.src)}
            alt={block.alt}
            loading="lazy"
            className="w-full rounded-[14px] border border-[var(--norah-border)]"
          />
          {block.caption && (
            <figcaption className="mt-2 text-[0.85rem] text-[var(--norah-text-subtle)]">{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getNewsPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader eyebrow={dateFormatter.format(new Date(post.date))} title={post.title} lead={post.excerpt} />

      <section className="band-paper">
        <Container>
          <article className="max-w-3xl">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
            <p className="mt-12">
              <Link href="/news" className="font-medium" style={{ color: "var(--norah-primary)" }}>
                ← All news
              </Link>
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
