import { useState } from "react";
import type { FeedType } from "../types/feed";
import { useStories } from "../hooks/useStories";
import { useDebounce } from "../hooks/useDebounce";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import StoryList from "../components/StoryList";

type Props = {
  readonly feed: FeedType;
};

export default function FeedPage({ feed }: Props) {
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query, 300);

  const {
    stories,
    loading,
    error,
    reload,
    loadMore,
  } = useStories(feed);

  const filteredStories = stories.filter((story) =>
    story.title
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase())
  );

  return (
    <>
      <div className="controls">
        <input
          type="text"
          placeholder="Search stories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading && <Loader feed={feed} />}
      {error && <ErrorState onRetry={reload} />}

      {!loading && !error && filteredStories.length === 0 && (
        <EmptyState feed={feed} />
      )}

      {!loading && !error && filteredStories.length > 0 && (
        <StoryList
          stories={filteredStories}
          loadMore={loadMore}
        />
      )}
    </>
  );
}