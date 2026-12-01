/**
 * 7 kyu
 * Sort the Vowels!
 * https://www.codewars.com/kata/59e49b2afc3c494d5d00002a/javascript
 *
 * Sorts the characters in a string into a vertical layout.
 * Vowels appear to the right of a pipe (|), while all other
 * characters appear to the left of a pipe.
 *
 * @param {string} s - The string to process.
 * @returns {string} A newline-separated string with each character
 * positioned according to whether it is a vowel.
 *
 * @example
 * sortVowels("Code")
 * // "C|\n|o\nd|\n|e"
 *
 * @example
 * sortVowels("Hello")
 * // "H|\n|e\nl|\nl|\n|o"
 *
 * @example
 * sortVowels("AEIOU")
 * // "|A\n|E\n|I\n|O\n|U"
 */
function sortVowels(s) {
  if (s != null && typeof s[Symbol.iterator] === "function") {
    const vowels = new Set(["a", "A", "e", "E", "i", "I", "o", "O", "u", "U"]);
    let result = [];
    for (const each of s) {
      result.push(vowels.has(each) ? "|" + each : each + "|");
    }
    return result.join("\n");
  }
  return "";
}
