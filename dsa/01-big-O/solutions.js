// ============================================================
// BIG O: ROUND 2 (brute force)
// Run with: node dsa/01-big-o/solutions.js
// ============================================================

// ------------------------------------------------------------
// PROBLEM 1 (Easy): Contains Duplicate
// Given an integer array nums, return true if any value appears
// at least twice, and false if every element is distinct.
//
// Time:  O(n²), nested loop over the same array
// Space: O(1), no extra storage
// ------------------------------------------------------------
function containsDuplicate(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // expected: false
console.log(containsDuplicate([7])); // expected: false
console.log(containsDuplicate([5, 3])); // expected: false (caught the old bug)

/*
EXPLANATION (Problem 1)
Why j starts at i + 1 (not 0 or 1):
  1. If j could equal i, an element gets compared with ITSELF.
     That is always "equal", so you'd get a false positive.
     Your bug: with j = 1, when i = 1 the code compared nums[1]
     to nums[1], so [5, 3] wrongly returned true.
  2. Starting at i + 1 checks each pair only once. Pair (0, 2) is
     the same as (2, 0), so there's no need to check both.
Analogy: i picks a person, j picks a partner. A person can't
partner with themselves, and Ali+Bo is the same pair as Bo+Ali.
*/

// ------------------------------------------------------------
// PROBLEM 2 (Medium): Two Sum
// Return the indices of the two numbers that add up to target.
// Exactly one solution exists. Can't use the same element twice.
//
// Time:  O(n²), nested loop over the same array
// Space: O(1), only loop variables
// ------------------------------------------------------------
function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return null;
}

console.log(twoSumBruteForce([2, 7, 11, 15], 9)); // expected: [0, 1]
console.log(twoSumBruteForce([3, 2, 4], 6)); // expected: [1, 2]
console.log(twoSumBruteForce([3, 3], 6)); // expected: [0, 1]

/*
EXPLANATION (Problem 2)
j = i + 1 for the same two reasons as Problem 1: it stops us
using the same element twice, and it avoids checking a pair in
both orders.
The [3, 3] test matters: the two values are equal, but they sit
at different positions (0 and 1), so using both is allowed.
return null is only a safety net. The problem guarantees a
solution, so it is never reached on valid input.
*/

// ------------------------------------------------------------
// PROBLEM 3 (Medium-hard): Product of Array Except Self
// result[i] = product of every element except nums[i].
// Don't use division.
//
// Time:  O(n²), for each of n indexes the inner loop walks n items
// Space: O(1) auxiliary, result is the output so it isn't counted
// ------------------------------------------------------------
function productExceptSelf(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    for (let j = 0; j < nums.length; j++) {
      if (j === i) {
        continue;
      }
      product = product * nums[j];
    }
    result.push(product);
  }
  return result;
}

console.log(productExceptSelf([1, 2, 3, 4])); // expected: [24, 12, 8, 6]
console.log(productExceptSelf([2, 2, 3])); // expected: [6, 6, 4] (caught the old bug)
console.log(productExceptSelf([2, 5])); // expected: [5, 2]
console.log(productExceptSelf([3])); // expected: [1]
console.log(productExceptSelf([0, 0])); // expected: [0, 0]

/*
EXPLANATION (Problem 3)
The bug you had: nums[j] === nums[i] compares VALUES.
With [2, 2, 3] that skips EVERY 2, not just the one at index i,
so index 0 gave 3 instead of 6.
The fix: j === i compares POSITIONS, so only one slot is skipped.

Why [3] returns [1]: with one element there is nothing else to
multiply, and multiplying nothing gives 1.

Why product starts at 1, not 0: 1 is the neutral value for
multiplication. Starting at 0 would make every answer 0.

Why the space is O(1): product and the loop variables don't grow
with n. The result array is the required output, so by convention
it isn't counted as extra space.
*/

