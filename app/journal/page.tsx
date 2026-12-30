import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import { posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <>
      <PageTitle title="Journal">Notes on stones, care and styling.</PageTitle>
      <div className="wrap max-w-3xl divide-y divide-ink/10 py-10">
        {posts.map((post) => (
          <article key={post.slug} className="py-8">
            <p className="eyebrow">{post.tag} · {post.date}</p>
            <h2 className="my-2 text-3xl">
              <Link href={`/journal/${post.slug}`} className="hover:text-gold">{post.title}</Link>
            </h2>
            <p className="text-muted">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </>
  );
}
