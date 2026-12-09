/**
 * 7 kyu
 * Driving School Series #2
 * https://www.codewars.com/kata/589b1c15081bcbfe6700017a/javascript
 *
 * Calculates the total cost based on the number of minutes.
 * The first 60 minutes cost 30. Each additional 30 minutes
 * (or part exceeding 5 minutes) costs an extra 10.
 *
 * @param {number} mins - The total duration in minutes.
 * @returns {number} The total cost.
 *
 * @example
 * cost(45);  // 30
 *
 * @example
 * cost(90);  // 40
 *
 * @example
 * cost(125); // 60
 */
function cost(mins) {
  if (mins < 60) return 30;
  mins -= 60;
  let total = 30 + Math.floor(mins / 30) * 10;
  if (mins % 30 > 5) total += 10;
  return total;
}
