import { reverseString } from "../src/reverseString.js";

test("reverses string", () => {
  expect(reverseString("hello")).toBe("olleh");
});