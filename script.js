// filepath: smallestCommons.js

/**
 * smallestCommons
 * --------------
 * Goal:
 * Given two numbers, find the smallest number that is divisible by:
 * - the first number
 * - the second number
 * - AND every whole number between them (inclusive)
 *
 * Example:
 * [1, 5] -> numbers are 1,2,3,4,5
 * smallest common multiple is 60 (60 is divisible by 1,2,3,4,5)
 *
 * @param {number[]} arr - an array with two numbers (order can be [5,1] or [1,5])
 * @returns {number} the smallest common multiple for the full range
 */
function smallestCommons(arr) {
  // 1) Extract the two numbers from the array
  const [a, b] = arr;

  // 2) Make sure we know which is smaller and which is bigger
  //    This handles inputs like [5, 1] correctly.
  const min = Math.min(a, b);
  const max = Math.max(a, b);

  /**
   * gcd (Greatest Common Divisor)
   * ----------------------------
   * gcd(x, y) is the biggest number that divides BOTH x and y.
   * We use the Euclidean Algorithm (very common and efficient):
   * - Keep replacing (x, y) with (y, x % y) until y becomes 0.
   * - When y is 0, x is the gcd.
   *
   * Example: gcd(12, 8)
   * 12 % 8 = 4  -> gcd(8, 4)
   * 8 % 4 = 0   -> gcd(4, 0) => 4
   */
  const gcd = (x, y) => {
    // Use absolute values to be safe (in case of negative numbers)
    let A = Math.abs(x);
    let B = Math.abs(y);

    // Repeat until B becomes 0
    while (B !== 0) {
      // A % B is the remainder when A is divided by B
      const remainder = A % B;

      // Shift values:
      // New A becomes old B
      A = B;

      // New B becomes the remainder
      B = remainder;
    }

    // When B is 0, A is the gcd
    return A;
  };

  /**
   * lcm (Least Common Multiple)
   * ---------------------------
   * lcm(x, y) is the smallest number that both x and y divide evenly.
   *
   * Important formula:
   * lcm(x, y) = (x * y) / gcd(x, y)
   *
   * Why this works (intuition):
   * - x*y counts all factors of x and y, but overlaps common factors twice
   * - dividing by gcd removes the duplicate overlap
   */
  const lcm = (x, y) => (x * y) / gcd(x, y);

  // 3) We will build the answer step-by-step for the whole range:
  //    Start with the smallest number as our "current" LCM.
  let result = min;

  // 4) Walk through every number from min+1 to max, combining with result.
  //    Each step ensures result becomes divisible by all numbers so far.
  //
  // Example range 1..5:
  // result = lcm(1,2) = 2
  // result = lcm(2,3) = 6
  // result = lcm(6,4) = 12
  // result = lcm(12,5) = 60
  for (let n = min + 1; n <= max; n += 1) {
    result = lcm(result, n);
  }

  // 5) After the loop, result is divisible by every number in the range.
  return result;
}

// Quick examples:
// smallestCommons([1, 5])  -> 60
// smallestCommons([5, 1])  -> 60
// smallestCommons([2, 10]) -> 2520
