import type { Story } from "../types/story";
import type { FeedType } from "../types/feed";

const BASE_URL = "https://hacker-news.firebaseio.com/v0";

export async function fetchStoryIds(feed: FeedType): Promise<number[]> {
  const res = await fetch(`${BASE_URL}/${feed}.json`);
  if (!res.ok) throw new Error("Failed to fetch stories");
  return res.json();
}

export async function fetchStory(id: number): Promise<Story> {
  const res = await fetch(`${BASE_URL}/item/${id}.json`);
  if (!res.ok) throw new Error("Failed to fetch story");
  return res.json();
}