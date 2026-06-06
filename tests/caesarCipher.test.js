import { caesarCipher } from "../src/caesarCipher.js";

test("simple shift", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
});

test("wrap around", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("preserves case", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});