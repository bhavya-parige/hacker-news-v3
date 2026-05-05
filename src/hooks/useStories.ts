import { useEffect, useState } from "react";
import { fetchStoryIds, fetchStory } from "../api/hackerNews";
import type { Story } from "../types/story";
import type { FeedType } from "../types/feed";

const PAGE_SIZE = 50;

export function useStories(feed: FeedType) {
  const [stories, setStories] = useState<Story[]>([]);
  const [ids, setIds] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  async function loadInitial() {
    try {
      setLoading(true);
      setError("");
      setStories([]);
      setPage(1);

      const storyIds = await fetchStoryIds(feed);
      setIds(storyIds);

      const firstBatch = storyIds.slice(0, PAGE_SIZE);
      const data = (await Promise.allSettled(firstBatch.map(fetchStory)))
      .flatMap(r => (r.status === "fulfilled" ? [r.value] : []));

      setStories(data);
    } catch {
      setError("Unable to load stories.");
    } finally {
      setLoading(false);
    }
  }

  async function loadMore() {
    if (loadingMore) return;

    try {
      setLoadingMore(true);

      const start = page * PAGE_SIZE;
      const nextIds = ids.slice(start, start + PAGE_SIZE);

      if (!nextIds.length) return;

      const data = (await Promise.allSettled(nextIds.map(fetchStory)))
      .flatMap(r => (r.status === "fulfilled" ? [r.value] : []));

      setStories((prev) => [...prev, ...data]);
      setPage((prev) => prev + 1);
    } catch {
      setError("Unable to load more stories.");
    } finally {
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    loadInitial();
  }, [feed]);

  return {
    stories,
    loading,
    loadingMore,
    error,
    reload: loadInitial,
    loadMore,
  };
}