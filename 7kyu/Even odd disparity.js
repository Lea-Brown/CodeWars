/**
 * 7 kyu
 * Even odd disparity
 * https://www.codewars.com/kata/59c62f1bdcc40560a2000060/solutions/javascript
 *
 * Calculates the difference between even and odd numbers in an array.
 *
 * Adds 1 for each even number and subtracts 1 for each odd number.
 * Ignores values that are not numbers.
 *
 * @param {Array<*>} a - The array of values to process.
 * @returns {number} The difference between the count of even and odd numbers.
 *
 * @example
 * solve([1, 2, 3, 4]); // 0
 *
 * @example
 * solve([2, 4, 6, 1]); // 2
 *
 * @example
 * solve([1, 3, 5, "hello"]); // -3
 */
function solve(a) {
  let result = 0;
  for (const value of a) {
    if (typeof value === "number") {
      result += value % 2 === 0 ? 1 : -1;
    }
  }
  return result;
}
