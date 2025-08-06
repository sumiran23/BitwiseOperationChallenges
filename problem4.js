/*
Description:
Given an array where every number appears twice except one, find the single unique number.
*/

function findUniqueElement(numbers) {
  let uniqueNum = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    uniqueNum = uniqueNum ^ numbers[i];
  }
  return uniqueNum;
}

console.log(findUniqueElement([2, 3, 2, 4, 6, 6, 7, 8, 7, 8, 4]));
