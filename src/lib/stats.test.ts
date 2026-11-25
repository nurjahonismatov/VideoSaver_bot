import { describe, expect, it } from "vitest";
import { detectPlatform } from "./stats";
describe("detectPlatform", () => {
  it("detects youtube short links", () => expect(detectPlatform("https://youtu.be/abc")).toBe("YouTube"));
  it("detects tiktok", () => expect(detectPlatform("https://www.tiktok.com/@a/video/1")).toBe("TikTok"));
  it("rejects unknown sites", () => expect(detectPlatform("https://example.com")).toBeNull());
});
