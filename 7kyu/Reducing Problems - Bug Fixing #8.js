/**
 * 7 kyu
 * Reducing Problems - Bug Fixing #8
 * https://www.codewars.com/kata/55d2603d506a40e162000056/javascript
 *
 * Checks whether the total score of team 1 is greater than team 2.
 *
 * @param {number[]} team1 - An array of scores for team 1.
 * @param {number[]} team2 - An array of scores for team 2.
 * @returns {boolean} True if team 1 has a higher total score; otherwise, false.
 *
 * @example
 * calculateTotal([10, 20, 30], [10, 20, 25]); // true
 *
 * @example
 * calculateTotal([5, 10], [10, 5]); // false
 *
 * @example
 * calculateTotal([15, 15, 20], [10, 10, 10]); // true
 */
function calculateTotal(team1, team2) {
  return team1.reduce((a, b) => a + b, 0) > team2.reduce((a, b) => a + b, 0);
}
