
"use client";

import { useEffect, useRef } from "react";

function formatTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  });
}

export default function MasonryFeed({ posts, hasMore, onLoadMore }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!sentinelRef.current) return;
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          onLoadMore?.();
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      }
    );

    observer.observe(sentinelRef.current);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, onLoadMore, posts.length]);

  if (!posts || posts.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center text-slate-400">
        <p className="text-sm font-medium">
          No posts yet. Upload images to get started.
        </p>
        <p className="text-xs">
          Your uploaded images will appear here in a masonry-style feed.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="masonry">
        {posts.map((post) => (
          <article
            key={post.id}
            className="masonry-item overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-sm shadow-slate-950/60"
          >
            <div className="relative overflow-hidden">
              <img
                src={post.src}
                alt={post.title}
                className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col gap-1 px-3 pb-3 pt-2">
              <h3 className="truncate text-xs font-semibold text-slate-50">
                {post.title}
              </h3>
              <p className="text-[0.7rem] text-slate-400">
                {formatTime(post.createdAt)}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div ref={sentinelRef} className="h-8 w-full" />

      {hasMore && (
        <div className="mt-2 flex justify-center text-[0.7rem] text-slate-500">
          <span>Loading more posts as you scroll…</span>
        </div>
      )}
    </>
  );
}
