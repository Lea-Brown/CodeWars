/**
 * 7 kyu
 * Number of Divisions
 * https://www.codewars.com/kata/5913152be0b295cf99000001/javascript
 *
 * Counts how many times a number can be divided by a divisor
 * using integer division before the result becomes smaller than the divisor.
 *
 * @param {number} n - The number to divide.
 * @param {number} divisor - The divisor to use.
 * @returns {number} The number of divisions performed.
 *
 * @example
 * divisions(100, 2); // 6
 *
 * @example
 * divisions(27, 3); // 3
 *
 * @example
 * divisions(10, 5); // 1
 */
const divisions = (n, divisor) => {
  if (divisor > n) return 0;
  let count = 1;
  while (n / divisor >= divisor) {
    n = Math.floor(n / divisor);
    count++;
  }
  return count;
};
