import { calculator } from "../src/calculator.js";

test("adds", () => {
  expect(calculator.add(2, 3)).toBe(5);
});

test("subtracts", () => {
  expect(calculator.subtract(5, 2)).toBe(3);
});

test("multiplies", () => {
  expect(calculator.multiply(3, 4)).toBe(12);
});

test("divides", () => {
  expect(calculator.divide(10, 2)).toBe(5);
});