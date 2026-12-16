/**
 * 7 kyu
 * Pull your words together, man!
 * https://www.codewars.com/kata/59ad7d2e07157af687000070/javascript
 *
 * Converts an array of words into a sentence.
 * Capitalises the first letter and adds a full stop.
 *
 * @param {string[]} words - An array of words to form a sentence.
 * @returns {string} The formatted sentence.
 *
 * @example
 * sentencify(["hello", "world"]);
 * // Returns: "Hello world."
 *
 * @example
 * sentencify(["javascript", "is", "fun"]);
 * // Returns: "Javascript is fun."
 *
 * @example
 * sentencify(["this", "is", "a", "test"]);
 * // Returns: "This is a test."
 */
function sentencify(words) {
  const sentence = words.join(" ");
  return sentence[0].toUpperCase() + sentence.slice(1) + ".";
}
