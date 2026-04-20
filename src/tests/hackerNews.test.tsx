import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchStoryIds, fetchStory } from "../api/hackerNews";

describe("api service", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("fetchStoryIds", () => {
    it("fetches story ids successfully", async () => {
      const mockIds = [1, 2, 3];

      vi.mocked(fetch).mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockIds),
      } as any);

      const result = await fetchStoryIds("topstories");

      expect(fetch).toHaveBeenCalledWith(
        "https://hacker-news.firebaseio.com/v0/topstories.json"
      );
      expect(result).toEqual(mockIds);
    });

    it("throws error when request fails", async () => {
      vi.mocked(fetch).mockResolvedValue({
        ok: false,
      } as any);

      await expect(fetchStoryIds("newstories")).rejects.toThrow(
        "Failed to fetch stories"
      );
    });
  });

  describe("fetchStory", () => {
    it("fetches a single story successfully", async () => {
      const mockStory = {
        id: 123,
        title: "React News",
        by: "bhavya",
        score: 99,
        time: 123456,
      };

      vi.mocked(fetch).mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockStory),
      } as any);

      const result = await fetchStory(123);

      expect(fetch).toHaveBeenCalledWith(
        "https://hacker-news.firebaseio.com/v0/item/123.json"
      );
      expect(result).toEqual(mockStory);
    });

    it("throws error when story request fails", async () => {
      vi.mocked(fetch).mockResolvedValue({
        ok: false,
      } as any);

      await expect(fetchStory(999)).rejects.toThrow(
        "Failed to fetch story"
      );
    });
  });
});