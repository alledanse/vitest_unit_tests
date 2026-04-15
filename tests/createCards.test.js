import { describe, it, expect } from "vitest";
import { createCards } from "../src/createCards";

describe("Create cards test", () => {
  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const values = [
    "Ace",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "Jack",
    "Queen",
    "King",
  ];

  it("should returns an array", () => {
    const cards = createCards({ suits, values });
    expect(Array.isArray(cards)).toBe(true);
  });
  it("creates a deck of 52 cards", () => {
    const cards = createCards({ suits, values });
    expect(cards).toHaveLength(52);
  });
  it("throws an error if suits or values are not standart lengths", () => {
    expect(() => createCards({ suits: ["Hearts"], values })).toThrow(/4/);
    expect(() => createCards({ suits, values: ["1", "2"] })).toThrow(/13/);
  });
  it("throws an error if suits or values are not arrays ", () => {
    expect(() => createCards({ suits: "not an array", values })).toThrow();
    expect(() => createCards({ suits, values: "not an array" })).toThrow();
  });

  it("creates card objects with {value, suit} properties", () => {
    const cards = createCards({ suits, values });
    const sample = cards[0];
    expect(sample).toBeTypeOf("object");
    expect(sample).toHaveProperty("suit");
    expect(sample).toHaveProperty("value");
  });

  it("creates combinations of suites and values", () => {
    const cards = createCards({ suits, values });
    const tenOfHearts = cards.find(
      (card) => card.value === "10" && card.suit === "Hearts",
    );
    expect(tenOfHearts).toBeDefined();
    const aceOfSpades = cards.find(
      (card) => card.value === "Ace" && card.suit === "Spades",
    );
    expect(aceOfSpades).toBeDefined();
  });

  it("throws an error for duplicate suits or values", () => {
    expect(() =>
      createCards({
        suits: ["Hearts", "Diamonds", "Clubs", "Clubs"],
        values,
      }),
    ).toThrow(/duplicates/);

    expect(() =>
      createCards({
        suits,
        values: [
          "Ace",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "Jack",
          "Queen",
          "Ace",
        ],
      }),
    ).toThrow(/duplicates/);
  });
});
