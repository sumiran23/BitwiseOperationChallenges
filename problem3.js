/*
Description:
Given two integers a and b, swap their values without using a temporary variable.
*/

function swap(a, b) {
  a = a ^ b;
  b = a ^ b;
  a = a ^ b;
  return [a, b];
}

console.log(swap(-2, 6));
