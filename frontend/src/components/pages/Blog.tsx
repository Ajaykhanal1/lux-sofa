"use client";

import { useEffect, useState } from "react";
import { StorePage } from "@/components/store/StorePage";
import { API_URL } from "@/lib/api";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  cover?: string;
  author?: string;
  publishedAt?: string;
  createdAt?: string;
};

const dateLabel = (post: Post) => {
  const date = post.publishedAt || post.createdAt;
  return date && !Number.isNaN(Date.parse(date))
    ? new Date(date).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
};

export function BlogIndex() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/blog`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setPosts)
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <StorePage>
      <main className="mx-auto max-w-[1280px] px-4 py-10 lg:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">
          Sofa One journal
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold">
          Stories for a more comfortable home
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Furniture care, room ideas, and inspiration from the Sofa One team.
        </p>

        {loading ? (
          <p className="py-20 text-center text-sm text-muted-foreground">Loading articles…</p>
        ) : failed ? (
          <p className="py-20 text-center text-sm text-muted-foreground">
            Articles are temporarily unavailable. Please try again later.
          </p>
        ) : posts.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <a
                key={post.id}
                href={`/blog/${encodeURIComponent(post.slug)}`}
                className="group overflow-hidden rounded-md border border-border bg-background transition hover:border-brand"
              >
                {post.cover ? (
                  <img
                    src={post.cover}
                    alt=""
                    className="aspect-[16/10] w-full bg-muted object-cover transition group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="aspect-[16/10] bg-muted" />
                )}
                <div className="p-4">
                  <p className="text-[10px] text-muted-foreground">
                    {[dateLabel(post), post.author].filter(Boolean).join(" · ")}
                  </p>
                  <h2 className="mt-2 font-display text-lg font-semibold group-hover:text-brand">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  )}
                  <span className="mt-4 inline-block text-xs font-semibold text-brand">
                    Read article →
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-md border border-dashed border-border py-16 text-center">
            <p className="text-sm font-semibold">No articles published yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Please check back soon for stories and ideas from Sofa One.
            </p>
          </div>
        )}
      </main>
    </StorePage>
  );
}

export function StaticPage({ slug }: { slug: string }) {
  const [page, setPage] = useState<Post | null | undefined>(undefined);

  useEffect(() => {
    fetch(`${API_URL}/api/pages/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setPage)
      .catch(() => setPage(null));
  }, [slug]);

  return (
    <StorePage>
      <main className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
        {page === undefined ? (
          <p className="py-20 text-center text-sm text-muted-foreground">Loading page…</p>
        ) : !page ? (
          <p className="py-20 text-center text-sm text-muted-foreground">
            This page could not be found.
          </p>
        ) : (
          <article>
            <h1 className="font-display text-3xl font-bold">{page.title}</h1>
            {page.excerpt && <p className="mt-3 text-sm text-muted-foreground">{page.excerpt}</p>}
            <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-foreground">
              {page.content}
            </div>
          </article>
        )}
      </main>
    </StorePage>
  );
}

export function BlogArticle({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null | undefined>(undefined);

  useEffect(() => {
    fetch(`${API_URL}/api/blog/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setPost)
      .catch(() => setPost(null));
  }, [slug]);

  return (
    <StorePage>
      <main className="mx-auto max-w-3xl px-4 py-8 lg:px-6">
        <a href="/blog" className="text-xs font-semibold text-brand hover:underline">
          ← All articles
        </a>
        {post === undefined ? (
          <p className="py-20 text-center text-sm text-muted-foreground">Loading article…</p>
        ) : !post ? (
          <p className="py-20 text-center text-sm text-muted-foreground">
            This article could not be found.
          </p>
        ) : (
          <article className="mt-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">
              Sofa One journal
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-xs text-muted-foreground">
              {[dateLabel(post), post.author].filter(Boolean).join(" · ")}
            </p>
            {post.cover && (
              <img
                src={post.cover}
                alt=""
                className="mt-6 max-h-[520px] w-full rounded-md bg-muted object-cover"
              />
            )}
            {post.excerpt && (
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
            )}
            <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-foreground">
              {post.content}
            </div>
          </article>
        )}
      </main>
    </StorePage>
  );
}
