import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { getNewsPosts } from "@/lib/news";
import { withBasePath } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "News",
  description: "Updates, press releases and milestones from the NORAH robotics adoption hub.",
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

const posts = getNewsPosts();

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News"
        title="Updates from the hub"
        lead="General news, milestones, deployment stories and press releases will be posted here as the programme progresses."
      />

      <section className="band-tint">
        <Container>
          {posts.length === 0 ? (
            <div className="glass-card mx-auto max-w-xl p-10 text-center">
              <h2 className="text-[1.2rem]">Nothing published yet</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--norah-text-subtle)]">
                The hub is at an early stage. Check back soon, or{" "}
                <a href="/contact" className="font-medium" style={{ color: "var(--norah-primary)" }}>
                  get in touch
                </a>{" "}
                to be notified when the first update goes live.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/news/${post.slug}`}
                  className={`glass-card grid gap-5 p-6 sm:items-center ${post.image ? "sm:grid-cols-[220px_1fr]" : ""}`}
                >
                  {post.image && (
                    <img
                      src={withBasePath(post.image.src)}
                      alt={post.image.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[12px] object-cover"
                    />
                  )}
                  <div>
                    <p className="text-[0.82rem] font-medium" style={{ color: "var(--norah-primary)" }}>
                      {dateFormatter.format(new Date(post.date))}
                    </p>
                    <h2 className="mt-1.5 text-[1.2rem]">{post.title}</h2>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--norah-text-subtle)]">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
