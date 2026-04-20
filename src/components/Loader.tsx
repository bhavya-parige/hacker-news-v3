import type { FeedType } from "../types/feed";

type Props = {
  readonly feed: FeedType;
};

const labels: Record<FeedType, string> = {
  newstories: "latest stories",
  topstories: "top stories",
  askstories: "Ask HN stories",
  showstories: "Show HN stories",
  jobstories: "job stories",
};

export default function Loader({ feed }: Props) {
  return (
    <p className="status">
      Loading {labels[feed]}...
    </p>
  );
}