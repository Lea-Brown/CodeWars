/**
 * 7 kyu
 * Happy Birthday, Darling!
 * https://www.codewars.com/kata/5e96332d18ac870032eb735f/javascript
 *
 * Returns a humorous age statement using a calculated number base.
 *
 * @param {number} n - The input age.
 * @returns {string} A formatted age statement.
 *
 * @example
 * womensAge(32); // "32? That's just 20, in base 16!"
 *
 * @example
 * womensAge(83); // "83? That's just 21, in base 41!"
 *
 * @example
 * womensAge(50); // "50? That's just 20, in base 25!"
 */
function womensAge(n) {
  const base = Math.floor(n / 2);
  const result = n % 2 === 0 ? 20 : 21;
  return `${n}? That's just ${result}, in base ${base}!`;
}
