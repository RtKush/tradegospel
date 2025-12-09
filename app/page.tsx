// app/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import Header from "./components/Header.jsx";
import ImageUpload from "./components/ImageUpload.jsx";
import MasonryFeed from "./components/MasonryFeed.jsx";
import NotificationToast from "./components/NotificationToast.jsx";

const INITIAL_BATCH = 8;
const LOAD_MORE_BATCH = 6;

type Post = {
  id: string;
  src: string;
  title: string;
  createdAt: string;
};

type AppNotification = {
  id: string;
  message: string;
  createdAt: string;
};

function generateMockPosts(): Post[] {
  const urls = [
    "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
    "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg",
    "https://images.pexels.com/photos/34950/pexels-photo.jpg",
    "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
    "https://images.pexels.com/photos/196667/pexels-photo-196667.jpeg",
    "https://images.pexels.com/photos/349758/pexels-photo-349758.jpeg",
    "https://images.pexels.com/photos/808465/pexels-photo-808465.jpeg",
    "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg",
    "https://images.pexels.com/photos/1252869/pexels-photo-1252869.jpeg",
    "https://images.pexels.com/photos/462162/pexels-photo-462162.jpeg",
    "https://images.pexels.com/photos/3493771/pexels-photo-3493771.jpeg",
    "https://images.pexels.com/photos/2649403/pexels-photo-2649403.jpeg",
  ];

  const now = Date.now();
  return urls.map((src, index) => ({
    id: `mock-${index}`,
    src,
    title: `Post #${index + 1}`,
    createdAt: new Date(now - index * 60000).toISOString(),
  }));
}

export default function HomePage() {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const stored = window.localStorage.getItem("image-blog-posts");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Post[];
        setAllPosts(parsed);
        setVisibleCount(Math.min(INITIAL_BATCH, parsed.length || INITIAL_BATCH));
      } catch {
        setAllPosts(generateMockPosts());
      }
    } else {
      setAllPosts(generateMockPosts());
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (allPosts.length === 0) return;

    window.localStorage.setItem("image-blog-posts", JSON.stringify(allPosts));
  }, [allPosts]);

  useEffect(() => {
    const messages = [
      "New image processing complete.",
      "Your latest post is live on the feed.",
      "Background sync finished successfully.",
      "New followers discovered your gallery.",
    ];

    const createRandomNotification = () => {
      const message =
        messages[Math.floor(Math.random() * messages.length)] ||
        "Background task completed.";
      const notif: AppNotification = {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        message,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [notif, ...prev]);
      setUnreadCount((prev) => prev + 1);
    };

    const timeoutId = setTimeout(createRandomNotification, 5000);
  
    const intervalId = setInterval(createRandomNotification, 20000);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);

  const visiblePosts = allPosts.slice(0, visibleCount);

  const handlePublishFromUpload = useCallback(
    (imageSources: string[]) => {
      if (!imageSources.length) return;

      setAllPosts((prevAll) => {
        const startingIndex = prevAll.length + 1;
        const newPosts: Post[] = imageSources.map((src, idx) => ({
          id: `local-${Date.now()}-${idx}-${Math.random()
            .toString(36)
            .slice(2, 8)}`,
          src,
          title: `Post #${startingIndex + idx}`,
          createdAt: new Date().toISOString(),
        }));

        const updated = [...newPosts, ...prevAll]; // new posts at top
        setVisibleCount((prevVisible) => prevVisible + newPosts.length);
        return updated;
      });
    },
    []
  );

  const handleLoadMore = useCallback(() => {
    setAllPosts((prevAll) => {
      if (prevAll.length === 0) return prevAll;

      let updatedAll = [...prevAll];

      const desiredVisible = visibleCount + LOAD_MORE_BATCH;

      if (desiredVisible > updatedAll.length) {
        const needed = desiredVisible - updatedAll.length;
        const baseToCopy = updatedAll.slice(0, needed);
        const copies: Post[] = baseToCopy.map((p) => ({
          ...p,
          id: `${p.id}-copy-${Math.random().toString(36).slice(2, 8)}`,
          createdAt: new Date().toISOString(),
        }));
        updatedAll = [...updatedAll, ...copies];
      }

      setVisibleCount((prev) =>
        Math.min(prev + LOAD_MORE_BATCH, updatedAll.length)
      );

      return updatedAll;
    });
  }, [visibleCount]);

  const handleNotificationsOpened = useCallback(() => {
    setUnreadCount(0);
  }, []);

  const hasMore = visibleCount < allPosts.length || allPosts.length > 0;

  return (
    <main className="min-h-screen flex flex-col">
      <Header unreadCount={unreadCount} onOpenNotifications={handleNotificationsOpened} />

      <div className="max-w-6xl w-full mx-auto px-4 pb-10">
        <section className="mt-6 mb-8">
          <ImageUpload onPublish={handlePublishFromUpload} />
        </section>

        <section>
          <MasonryFeed posts={visiblePosts} hasMore={hasMore} onLoadMore={handleLoadMore} />
        </section>
      </div>

      <NotificationToast notifications={notifications} />
    </main>
  );
}
