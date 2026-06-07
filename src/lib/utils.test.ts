import { describe, it, expect } from "vitest";
import { formatScore, scoreTone } from "./utils";

describe("formatScore", () => {
  it("rounds to nearest integer", () => {
    expect(formatScore(72.4)).toBe("72");
    expect(formatScore(85.6)).toBe("86");
  });
});

describe("scoreTone", () => {
  it("returns excellent for scores >= 85", () => {
    expect(scoreTone(85)).toBe("excellent");
    expect(scoreTone(100)).toBe("excellent");
  });

  it("returns good for scores >= 70", () => {
    expect(scoreTone(70)).toBe("good");
    expect(scoreTone(84)).toBe("good");
  });

  it("returns fair for scores >= 50", () => {
    expect(scoreTone(50)).toBe("fair");
    expect(scoreTone(69)).toBe("fair");
  });

  it("returns poor for scores < 50", () => {
    expect(scoreTone(49)).toBe("poor");
    expect(scoreTone(0)).toBe("poor");
  });
});
