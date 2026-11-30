/**
 * 7 kyu
 * Distance from the average
 * https://www.codewars.com/kata/568ff914fc7a40a18500005c/javascript
 *
 * Calculates the difference between each number and the array average.
 * Each result is rounded to two decimal places.
 *
 * @param {number[]} arr - The array of numbers.
 * @returns {number[]} An array of differences from the average.
 *
 * @example
 * distancesFromAverage([1, 2, 3, 4, 5]);
 * // [-2, -1, 0, 1, 2]
 *
 * @example
 * distancesFromAverage([10, 20, 30]);
 * // [10, 0, -10]
 *
 * @example
 * distancesFromAverage([1, 2, 4]);
 * // [1.33, 0.33, -1.67]
 */
function distancesFromAverage(arr) {
  let ave = arr.reduce((acc, add) => acc + add, 0) / arr.length;
  let result = [];
  for (const each of arr) {
    result.push(Number((ave - each).toFixed(2)));
  }
  return result;
}
