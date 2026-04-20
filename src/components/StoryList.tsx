import { Virtuoso } from "react-virtuoso";
import StoryCard from "./StoryCard";
import type { Story } from "../types/story";

type Props = Readonly<{
  stories: Story[];
  loadMore: () => void;
}>;

export default function StoryList({
  stories,
  loadMore,
}: Props) {
  if (!stories.length) {
    return <p className="status">No stories found.</p>;
  }

  return (
    <Virtuoso
      useWindowScroll
      data={stories}
      endReached={loadMore}
      overscan={400}
      style={{ width: "100%" }}
      itemContent={(_, story) => (
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0.5rem 1rem",
          }}
        >
          <StoryCard story={story} />
        </div>
      )}
    />
  );
}