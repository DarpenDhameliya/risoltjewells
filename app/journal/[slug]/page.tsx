import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageTitle from "@/components/PageTitle";
import { posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title ?? "Not found" };
}

async function Article({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <article>
      <PageTitle eyebrow={`${post.tag} · ${post.date}`} title={post.title} />
      <div className="wrap max-w-2xl space-y-5 py-12 leading-relaxed">
        {post.body.map((text) => <p key={text}>{text}</p>)}
        <Link href="/journal" className="link inline-block text-sm">Back to the journal</Link>
      </div>
    </article>
  );
}

export default function PostPage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <Suspense fallback={<p className="wrap py-24 text-center text-muted">Loading…</p>}>
      <Article params={params} />
    </Suspense>
  );
}
