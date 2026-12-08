/**
 * 7 kyu
 * Borrower Speak
 * https://www.codewars.com/kata/57d2ba8095497e484e00002e/javascript
 *
 * Removes all non-English letters from a string and converts the remaining
 * letters to lowercase.
 *
 * @param {string} s - The input string.
 * @returns {string} The string containing only lowercase English letters.
 *
 * @example
 * borrow("Hello, World!") // "helloworld"
 *
 * @example
 * borrow("JavaScript 123") // "javascript"
 *
 * @example
 * borrow("A-B_C! 42") // "abc"
 */
function borrow(s) {
  const letters = new Set(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  );
  let result = "";
  for (const each of s) {
    if (letters.has(each)) {
      result += each.toLowerCase();
    }
  }
  return result;
}
