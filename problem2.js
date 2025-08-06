/*
Description:
Given a non-negative integer n, return true if it is a power of two (e.g., 1, 2, 4, 8...), otherwise false.
*/

function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(3));
