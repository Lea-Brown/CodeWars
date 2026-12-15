/**
 * 7 kyu
 * Say "Hello World" JS Style
 * https://www.codewars.com/kata/53a20af2e0afd3e2cd000333/javascript
 *
 * Creates a function that combines two strings with a space.
 *
 * @param {string} hello - The first string.
 * @returns {function(string): string} A function that accepts the second string and returns both strings combined.
 *
 * @example
 * say("Hello")("World"); // "Hello World"
 *
 * @example
 * say("Good")("Morning"); // "Good Morning"
 *
 * @example
 * say("JavaScript")("Rocks"); // "JavaScript Rocks"
 */
function say(hello) {
  return function (world) {
    return `${hello} ${world}`;
  };
}
