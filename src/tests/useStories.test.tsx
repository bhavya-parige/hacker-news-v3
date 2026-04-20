import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { useStories } from "../hooks/useStories";
import * as api from "../api/hackerNews";
import type { Story } from "../types/story";

vi.mock("../../api/hackerNews");

const mockStories: Story[] = Array.from({ length: 120 }, (_, i) => ({
  id: i + 1,
  title: `Story ${i + 1}`,
  by: "user",
  time: 123,
  score: 10,
  url: "",
}));

describe("useStories", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("loads initial stories", async () => {
    vi.spyOn(api, "fetchStoryIds").mockResolvedValue([1, 2, 3]);
    vi.spyOn(api, "fetchStory").mockImplementation(async (id: number) =>
      mockStories.find((s) => s.id === id)!
    );

    const { result } = renderHook(() => useStories("topstories"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.stories.length).toBe(3);
    expect(result.current.error).toBe("");
  });

  it("handles API error state", async () => {
    vi.spyOn(api, "fetchStoryIds").mockRejectedValue(new Error("API fail"));

    const { result } = renderHook(() => useStories("topstories"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("Unable to load stories.");
    expect(result.current.stories).toEqual([]);
  });

  it("loads more stories with pagination", async () => {
    vi.spyOn(api, "fetchStoryIds").mockResolvedValue(
      Array.from({ length: 120 }, (_, i) => i + 1)
    );

    vi.spyOn(api, "fetchStory").mockImplementation(async (id: number) => ({
      id,
      title: `Story ${id}`,
      by: "user",
      time: 123,
      score: 10,
      url: "",
    }));

    const { result } = renderHook(() => useStories("topstories"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.stories.length).toBe(50); // PAGE_SIZE

    await act(async () => {
      await result.current.loadMore();
    });

    expect(result.current.stories.length).toBe(100);
  });
});