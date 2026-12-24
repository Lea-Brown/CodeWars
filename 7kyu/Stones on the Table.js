/**
 * 7 kyu
 * Stones on the Table
 * https://www.codewars.com/kata/5f70e4cce10f9e0001c8995a/javascript
 *
 * Counts the number of consecutive duplicate values in an array.
 *
 * Only compares each value with the immediately preceding value.
 *
 * @param {Array<*>} stones - The array of values to check.
 * @returns {number} The total number of consecutive duplicates.
 *
 * @example
 * solve(["a", "a", "b", "b", "b", "c"]); // 3
 *
 * @example
 * solve([1, 1, 2, 3, 3]); // 2
 *
 * @example
 * solve(["a", "b", "c"]); // 0
 */
function solve(stones) {
  let count = 0;
  let last = "";
  for (const value of stones) {
    value === last ? count++ : (last = value);
  }
  return count;
}
