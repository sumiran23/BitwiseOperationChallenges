/*
Description:
Given a non-negative integer n, return the number of 1s in its binary representation.
*/

function countSetBits(n) {
  let noOfSetBits = 0;

  while (n !== 0) {
    n = n & (n - 1);
    noOfSetBits++;
  }

  return noOfSetBits;
}

console.log(countSetBits(16));
