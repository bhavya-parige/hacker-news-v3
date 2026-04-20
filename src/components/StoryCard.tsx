import type { Story } from "../types/story";
import { formatTime } from "../utils/formatTime";
import triangle from "../assets/triangle.png";

type Props = {
  readonly story: Story;
};

export default function StoryCard({ story }: Props) {

  return (
    <article className="card">
      <h2>
        <a href={story.url} target="_blank" rel="noreferrer">
          {story.title}
        </a>
      </h2>

      <div className="meta">
        <span className="score">
          <img src={triangle} alt="Upvote" className="triangle-icon" /> 
          {`${story.score} points`}
        </span>
        <span>by {story.by}</span>
        <span>{formatTime(story.time)}</span>
        <span>{story.descendants ?? 0} comments</span>
      </div>
    </article>
  );
}