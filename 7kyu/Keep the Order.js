/**
 * 7 kyu
 * Keep the Order
 * https://www.codewars.com/kata/582aafca2d44a4a4560000e7/javascript
 *
 * Finds the index of the first element greater than or equal to a given value.
 * Returns the array length if no such element exists.
 *
 * @param {number[]} ary - The array of numbers to search.
 * @param {number} val - The value to compare against.
 * @returns {number} The index of the first matching element, or the array length.
 *
 * @example
 * keepOrder([1, 2, 4, 5], 3); // 2
 *
 * @example
 * keepOrder([1, 2, 4, 5], 4); // 2
 *
 * @example
 * keepOrder([1, 2, 4, 5], 6); // 4
 */
function keepOrder(ary, val) {
  for (let i = 0; i < ary.length; i++) {
    if (ary[i] >= val) return i;
  }
  return ary.length;
}
