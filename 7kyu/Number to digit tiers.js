/**
 * 7 kyu
 * Number to digit tiers
 * https://www.codewars.com/kata/586bca7fa44cfc833e00005c/javascript
 *
 * Creates an array containing the cumulative digits of a number.
 *
 * @param {number} num - The number to split into cumulative digit tiers.
 * @returns {string[]} An array of strings, each containing the digits up to that position.
 *
 * @example
 * createArrayOfTiers(1234); // ["1", "12", "123", "1234"]
 *
 * @example
 * createArrayOfTiers(567); // ["5", "56", "567"]
 *
 * @example
 * createArrayOfTiers(9082); // ["9", "90", "908", "9082"]
 */
function createArrayOfTiers(num) {
  let result = [];
  let strNum = "";
  for (const each of num.toString()) {
    result.push((strNum += each));
  }
  return result;
}
