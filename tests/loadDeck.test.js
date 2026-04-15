import { describe, it, expect } from "vitest";
import { loadDeck } from "../src/loadDeck";

describe("load deck tests", () => {
  it("returns a promise that resolves", async () => {
    const result = loadDeck();

    expect(result).toBeInstanceOf(Promise);
    await expect(result).resolves.toBeDefined();
  });
  it("resolves a {suits[4], values[13]} deck", async () => {
    const deck = await loadDeck();

    expect(deck).toEqual(
      expect.objectContaining({
        suits: expect.any(Array),
        values: expect.any(Array),
      }),
    );
    expect(typeof deck).toBe("object");
    expect(deck).toHaveProperty("suits");
    expect(deck).toHaveProperty("values");

    expect(Array.isArray(deck.suits)).toBe(true);
    expect(Array.isArray(deck.values)).toBe(true);

    expect(deck.suits).toHaveLength(4);
    expect(deck.values).toHaveLength(13);
  });
  it("supports another id, e.g. 'pokemon'", async () => {
    const deck = await loadDeck("pokemon");

    expect(deck.suits).toHaveLength(4);
    expect(deck.values).toHaveLength(13);
  });
  it("rejects with an error for unknown ids", async () => {
    const deck = loadDeck("unknown-id");

    await expect(deck).rejects.toThrow(/not found/i);
  });
});
