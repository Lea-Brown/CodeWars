/**
 * 7 kyu
 * Possibilities Array
 * https://www.codewars.com/kata/59b710ed70a3b7dd8f000027/javascript
 *
 * Checks whether an array contains every integer from 0 to length - 1.
 *
 * @param {number[]} x - The array of numbers to check.
 * @returns {boolean} True if every integer from 0 to length - 1 exists.
 *
 * @example
 * isAllPossibilities([0, 1, 2]); // true
 *
 * @example
 * isAllPossibilities([1, 2, 3]); // false
 *
 * @example
 * isAllPossibilities([0, 2, 1, 3]); // true
 */
function isAllPossibilities(x) {
  const set = new Set(x);
  for (let i = 0; i < x.length; i++) {
    if (!set.has(i)) return false;
  }
  return true;
}
