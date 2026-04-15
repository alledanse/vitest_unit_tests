import { describe, expect, it } from "vitest";
import { longestString, isPrime, shippingCost } from "../src/examples";

describe("example.longestString", () => {
  it("longest string function tests", () => {
    const res = longestString("abcd", "abc");

    expect(res).toBe("abcd");
  });

  it("returns first string when both strings are of equal length", () => {
    const res = longestString("abcd", "dcba");
    expect(res).toBe("abcd");
  });

  it("handles empty string", () => {
    expect(longestString(" ", "dcba")).toBe("dcba");
    expect(longestString("dcba", "")).toBe("dcba");
    expect(longestString("", "")).toBe("");
  });

  it("ignores leading/trailing whitespaces", () => {
    expect(longestString("  abc  ", "dcba")).toBe("dcba");
  });
});

describe("examples.isPrime - first version", () => {
  it("returns true/truthy for small prime numbers", () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);

    expect(isPrime(5)).toBeTruthy();
  });

  it("returns false/falsy for non-primes", () => {
    expect(isPrime(1)).toBe(false);
    expect(isPrime(0)).toBe(false);

    expect(isPrime(4)).toBeFalsy();
  });

  it("matches results in an array using toEqual", () => {
    const numbers = [2, 3, 4, 5];
    const results = numbers.map(isPrime);

    console.log(results);

    expect(results).toEqual([true, true, false, true]);
  });

  it("detects primes within a filtered list", () => {
    const nums = [1, 2, 3, 4, 5, 6, 7];
    const primes = nums.filter(isPrime);

    console.log(primes);

    expect(primes).toContain(7);
    expect(primes).not.toContain(4);
  });

  it("throws an error when passed a non-number", () => {
    const badCall = () => isPrime("abcd");

    expect(badCall).toThrow();
    expect(badCall).toThrow("Input must be a number");
  });

  it("has correct type for result", () => {
    expect(isPrime(7)).toBeTypeOf("boolean");
    expect(typeof isPrime(8)).toBe("boolean");
  });
});

describe("examples.isPrime - second version", () => {
  // 0 and 1 are not prime and 2 is the only even prime
  it("treats 0 and 1 as non-prime, and 2 as prime", () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(2)).toBe(true);
  });

  // even numbers greater than 2 are not prime
  it("returns false all even numbers > 2", () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(10)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });

  // test some common primes
  it("identifies common primes", () => {
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
  });

  // perfect-squares are not prime (tests loop logic)
  it("returns false for perfect squares reliably", () => {
    expect(isPrime(49)).toBe(false);
    expect(isPrime(121)).toBe(false);
  });

  // check for non-integers
  it("returns false for non-integers", () => {
    expect(isPrime(2.5)).toBe(false);
  });

  // throw error for non-number input
  it("throws an error for non-number inputs", () => {
    const badCall = () => isPrime("abcdef");

    expect(badCall).toThrow();
  });
});

describe("examples.shippingCost", () => {
  // too loose example: passes for wrong prices
  it("returns a number", () => {
    expect(shippingCost(2)).toBeTypeOf("number");
  });

  // better: test exact prices for interior weights
  it.each([
    { weight: 0.5, expected: 3.99 },
    { weight: 3, expected: 5.99 },
    { weight: 10, expected: 8.99 },
    { weight: 50, expected: 14.99 },
  ])("charges correct prices for interior weights", ({ weight, expected }) => {
    expect(shippingCost(weight)).toBe(expected);
  });

  // boundary testing: test boundaries of each tier
  it.each([
    { weight: 1, expected: 3.99 },
    { weight: 5, expected: 5.99 },
    { weight: 20, expected: 8.99 },
    { weight: 21, expected: 14.99 },
  ])("charges correct prices at boundaries", ({ weight, expected }) => {
    expect(shippingCost(weight)).toBe(expected);
  });

  // test valid coupon behavior
  it("applies FREESHIPPING coupon exactly", () => {
    expect(shippingCost(1, "FREESHIPPING")).toBe(0);
    expect(shippingCost(21, "FREESHIPPING")).toBe(0);
  });

  // test non-matching coupon behavior
  it("ignores non-matching coupons", () => {
    expect(shippingCost(1, "freeshipping")).toBe(3.99);
    expect(shippingCost(1, "NOTHING")).toBe(3.99);
    expect(shippingCost(1)).toBe(3.99);
  });

  // test invalid weight inputs
  it("throws an error for invalid weights", () => {
    // too tight
    // expect(() => shippingCost(0)).toThrow(/the weight must be greater than 0/i)

    // better: flexible error message matching
    expect(() => shippingCost(0)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost(-5)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost("2")).toThrow(/(?=.*weight)(?=.*number)/i);
  });

  // test invalid coupon inputs
  it("throws when coupon is not a string", () => {
    expect(() => shippingCost(1, 123)).toThrow(/coupon/i);
    expect(() => shippingCost(1, null)).toThrow(/coupon/i);
  });
});
