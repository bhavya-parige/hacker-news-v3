import type { FeedType } from "../types/feed";

type Props = {
  readonly feed: FeedType;
};

const messages: Record<FeedType, string> = {
  newstories: "No latest stories found.",
  topstories: "No top stories found.",
  askstories: "No Ask HN posts found.",
  showstories: "No Show HN posts found.",
  jobstories: "No job postings found.",
};

export default function EmptyState({ feed }: Props) {
  return (
    <div className="status">
      <p>{messages[feed]}</p>
    </div>
  );
}