/**
 * 7 kyu
 * How Many Unique Consonants?
 * https://www.codewars.com/kata/5a19226646d843de9000007d/javascript
 *
 * Counts the number of unique consonants in a string.
 *
 * Converts the string to lowercase and uses a Set to avoid counting
 * duplicate consonants. Ignores vowels, spaces, numbers and symbols.
 *
 * @param {string} str - The input string.
 * @returns {number} The number of unique consonants.
 *
 * @example
 * countConsonants("hello"); // 3 (h, l)
 * countConsonants("JavaScript"); // 7 (j, v, s, c, r, p, t)
 * countConsonants("AEIOU"); // 0
 */
function countConsonants(str) {
  const consonants = new Set("bcdfghjklmnpqrstvwxyz");
  const unique = new Set();
  for (const each of str.toLowerCase()) {
    if (consonants.has(each)) unique.add(each);
  }
  return unique.size;
}
