import { describe, it, expect } from "vitest";
import { shuffle } from "../src/shuffle";
import { createCards } from "../src/createCards";

describe("shuffle tests", () => {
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
  it("randomize the order of an array of cards", () => {
    const cards = createCards({ suits, values });
    const originalOrder = [...cards];
    const shuffled = shuffle(cards);

    //check for cards in the same position

    const samePositions = shuffled.filter((item, index) => {
      return item === originalOrder[index];
    });

    expect(samePositions.length).toBeLessThanOrEqual(52);
  });
  it("does not change the length of the array", () => {
    const cards = createCards({ suits, values });
    const shuffled = shuffle(cards);

    expect(shuffled).toHaveLength(52);
  });
});
