import { useCallback, useEffect, useRef, useState } from "react";
import { fetchStoryIds, fetchStory } from "../api/hackerNews";
import type { Story } from "../types/story";
import type { FeedType } from "../types/feed";

const PAGE_SIZE = 50;
const POLL_INTERVAL = 60_000;

export function useStories(feed: FeedType) {
  const [stories, setStories] = useState<Story[]>([]);
  const [ids, setIds] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // NEW
  const [newStories, setNewStories] = useState<Story[]>([]);
  const [hasNewStories, setHasNewStories] = useState(false);

  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);

  const loadInitial = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");
      setStories([]);
      setPage(1);

      // reset banner state
      setNewStories([]);
      setHasNewStories(false);

      const storyIds = await fetchStoryIds(feed);

      if (requestId !== requestIdRef.current) return;

      setIds(storyIds);

      const firstBatch = storyIds.slice(0, PAGE_SIZE);

      const results = await Promise.allSettled(
        firstBatch.map(fetchStory)
      );

      if (requestId !== requestIdRef.current) return;

      const data = results.flatMap((r) =>
        r.status === "fulfilled" ? [r.value] : []
      );

      setStories(data);
    } catch {
      if (requestId === requestIdRef.current) {
        setError("Unable to load stories.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [feed]);

  const refreshStories = useCallback(async () => {
    try {
      setRefreshing(true);

      const latestIds = await fetchStoryIds(feed);

      const currentIdsSet = new Set(ids);

      const newIds: number[] = [];

      for (const id of latestIds) {
        if (currentIdsSet.has(id)) break;
        newIds.push(id);
      }

      if (newIds.length === 0) return;

      const results = await Promise.allSettled(
        newIds.map(fetchStory)
      );

      const fetchedStories = results.flatMap((r) =>
        r.status === "fulfilled" ? [r.value] : []
      );

      setIds(latestIds);

      // Store separately instead of auto-inserting
      setNewStories((prev) => {
        const existing = new Set(prev.map((s) => s.id));

        const unique = fetchedStories.filter(
          (story) => !existing.has(story.id)
        );

        return [...unique, ...prev];
      });

      setHasNewStories(true);
    } catch {
      // Silent polling failure
    } finally {
      setRefreshing(false);
    }
  }, [feed, ids]);

  const showNewStories = useCallback(() => {
    if (!newStories.length) return;

    setStories((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));

      const uniqueNewStories = newStories.filter(
        (story) => !existingIds.has(story.id)
      );

      return [...uniqueNewStories, ...prev].slice(
        0,
        page * PAGE_SIZE
      );
    });

    setNewStories([]);
    setHasNewStories(false);
  }, [newStories, page]);

  const loadMore = useCallback(async () => {
    if (loadingMoreRef.current) return;

    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const start = page * PAGE_SIZE;
      const nextIds = ids.slice(start, start + PAGE_SIZE);

      if (!nextIds.length) return;

      const results = await Promise.allSettled(
        nextIds.map(fetchStory)
      );

      const data = results.flatMap((r) =>
        r.status === "fulfilled" ? [r.value] : []
      );

      setStories((prev) => [...prev, ...data]);
      setPage((prev) => prev + 1);
    } catch {
      setError("Unable to load more stories.");
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [ids, page]);

  useEffect(() => {
    loadInitial();

    return () => {
      requestIdRef.current++;
    };
  }, [loadInitial]);

useEffect(() => {
  let intervalId: ReturnType<typeof setInterval> | null = null;

  function startPolling() {
    // Prevent duplicate intervals
    if (intervalId) return;

    intervalId = setInterval(() => {
      refreshStories();
    }, POLL_INTERVAL);
  }

  function stopPolling() {
    if (!intervalId) return;

    clearInterval(intervalId);
    intervalId = null;
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stopPolling();
    } else {
      // Refresh immediately when tab becomes active
      refreshStories();

      // Resume polling
      startPolling();
    }
  }

  // Only poll when tab is visible
  if (!document.hidden) {
    startPolling();
  }

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {
    stopPolling();

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, [refreshStories]);

  return {
    stories,
    loading,
    loadingMore,
    refreshing,
    error,

    // NEW
    hasNewStories,
    newStoriesCount: newStories.length,
    showNewStories,

    reload: loadInitial,
    loadMore,
  };
}