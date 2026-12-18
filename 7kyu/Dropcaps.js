/**
 * 7 kyu
 * Dropcaps
 * https://www.codewars.com/kata/559e5b717dd758a3eb00005a/javascript
 *
 * Converts each word longer than two characters to capitalised form.
 * Words with two or fewer characters remain unchanged.
 *
 * @param {string} n - The input string.
 * @returns {string} The string with qualifying words capitalised.
 *
 * @example
 * dropCap("apple banana cherry");
 * // Returns: "Apple Banana Cherry"
 *
 * @example
 * dropCap("a an the apple");
 * // Returns: "a an the Apple"
 *
 * @example
 * dropCap("HELLO world js");
 * // Returns: "Hello World js"
 */
function dropCap(n) {
  return n
    .split(" ")
    .map((word) => {
      return word.length > 2
        ? word[0].toUpperCase() + word.slice(1).toLowerCase()
        : word;
    })
    .join(" ");
}
