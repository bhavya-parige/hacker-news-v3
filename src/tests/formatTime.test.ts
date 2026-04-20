import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { formatTime } from "../utils/formatTime";

describe("formatTime", () => {
  const NOW = 1_000_000_000_000; // fixed timestamp in ms

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return seconds ago", () => {
    const unixTime = Math.floor((NOW - 45_000) / 1000); // 45 sec ago
    expect(formatTime(unixTime)).toBe("45 seconds ago");
  });

  it("should handle singular second correctly", () => {
    const unixTime = Math.floor((NOW - 1_000) / 1000);
    expect(formatTime(unixTime)).toBe("1 second ago");
  });

  it("should return minutes ago", () => {
    const unixTime = Math.floor((NOW - 5 * 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("5 minutes ago");
  });

  it("should handle singular minute correctly", () => {
    const unixTime = Math.floor((NOW - 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("1 minute ago");
  });

  it("should return hours ago", () => {
    const unixTime = Math.floor((NOW - 3 * 60 * 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("3 hours ago");
  });

  it("should return days ago", () => {
    const unixTime = Math.floor((NOW - 2 * 24 * 60 * 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("2 days ago");
  });

  it("should return months ago", () => {
    const unixTime = Math.floor((NOW - 3 * 30 * 24 * 60 * 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("3 months ago");
  });

  it("should return years ago", () => {
    const unixTime = Math.floor((NOW - 2 * 12 * 30 * 24 * 60 * 60_000) / 1000);
    expect(formatTime(unixTime)).toBe("2 years ago");
  });

  it("should not return negative time for future timestamps", () => {
    const unixTime = Math.floor((NOW + 10_000) / 1000);
    expect(formatTime(unixTime)).toBe("0 seconds ago");
  });
});