/**
 * 7 kyu
 * Find twins
 * https://www.codewars.com/kata/5834315e06f227a6ac000099/javascript
 *
 * Finds and returns the first duplicate element in an array.
 *
 * Uses a Set to keep track of elements that have already been encountered.
 * Returns null if no duplicate is found.
 *
 * @param {Array<*>} arr - The array to search for duplicates.
 * @returns {*} The first duplicate element, or null if none exists.
 *
 * @example
 * elimination([1, 2, 3, 2, 4]);
 * // Returns: 2
 *
 * @example
 * elimination(["a", "b", "c", "a"]);
 * // Returns: "a"
 *
 * @example
 * elimination([1, 2, 3, 4, 5]);
 * // Returns: null
 */
function elimination(arr) {
  const set = new Set();
  for (const each of arr) {
    if (set.has(each)) return each;
    set.add(each);
  }
  return null;
}
