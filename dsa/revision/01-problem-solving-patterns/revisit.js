// ============================================================
// REVISION 01: PROBLEM SOLVING PATTERNS
// Part 1: problems rewritten from memory
// Run with: node dsa/revision/01-problem-solving-patterns/revisit.js
//
// For each problem: Pattern, Plan, Time/Space, code, tests,
// then the EXPLANATION after the code.
// ============================================================

// ------------------------------------------------------------
// 1. containsDuplicate
// Return true if any value appears at least twice.
//
// Pattern: frequency counter (remember what you have seen)
// Plan:
//   1. make an empty object
//   2. for each value: if it is already in the object, return true
//   3. otherwise add it
//   4. return false at the end
//
// Time:  O(n)
// Space: O(n)
// ------------------------------------------------------------
function containsDuplicate(arr) {
  const seen = {};
  for (const val of arr) {
    if (seen[val]) return true;
    seen[val] = true;
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // expected: false
console.log(containsDuplicate([7])); // expected: false
console.log(containsDuplicate([0, 0])); // expected: true

/*
EXPLANATION
Your version was correct. Each lookup in an object is O(1), so one pass
over n items is O(n). The price is memory: up to n values stored.
Small thing: object keys are always strings, so the numbers 1 and "1"
are the same key. If that matters, use a Set (new Set(arr).size !== arr.length).
*/

// ------------------------------------------------------------
// 2. firstUniqueChar
// Return the first character that appears only once, or null.
//
// Pattern: frequency counter, then a second pass in the ORIGINAL order
// Plan:
//   1. count every character in an object
//   2. loop over the STRING again, in order
//   3. return the first character whose count is 1
//   4. otherwise return null
//
// Time:  O(n)  (two separate loops add)
// Space: O(k)  (k = distinct characters)
// ------------------------------------------------------------
function firstUniqueChar(str) {
  const counts = {};
  for (const ch of str) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  for (const ch of str) {
    // loop over the string, not the object
    if (counts[ch] === 1) return ch;
  }
  return null;
}

console.log(firstUniqueChar("swiss")); // expected: "w"
console.log(firstUniqueChar("aabb")); // expected: null
console.log(firstUniqueChar("leetcode")); // expected: "l"
console.log(firstUniqueChar("")); // expected: null
console.log(firstUniqueChar("z1")); // expected: "z"  (your version returned "1")

/*
EXPLANATION
The bug in your version: you looped over the OBJECT (for...in) in the
second loop. A JavaScript object does not keep keys in the order you added
them. Keys that look like integers ("1", "2", ...) always come first, in
ascending order, and the other keys come after that.
So for "z1" the object's order is "1", then "z", and your function returned
"1" even though "z" came first in the string.
The fix: loop over the original STRING, because the string has the real order.
Rule to remember: if the order of the input matters, loop over the input,
not over the object you built from it.
*/

// ------------------------------------------------------------
// 3. twoSum
// Return the indices of the two numbers that add up to target.
//
// Pattern: frequency counter, storing the index
// Plan:
//   1. object mapping value -> index
//   2. for each number, needed = target - number
//   3. if needed is in the object, return [its index, current index]
//   4. otherwise store the current number and its index
//
// Time:  O(n)
// Space: O(n)
// ------------------------------------------------------------
function twoSum(nums, target) {
  const seen = {};
  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];
    if (needed in seen) return [seen[needed], i];
    seen[nums[i]] = i;
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // expected: [1, 2]
console.log(twoSum([3, 3], 6)); // expected: [0, 1]

/*
EXPLANATION
Why `needed in seen` and not `if (seen[needed])`: an index can be 0, and
0 is falsy, so the second form would miss a match at index 0.
Why check BEFORE storing: so a number cannot pair with itself.
*/

// ------------------------------------------------------------
// 4. productExceptSelf
// result[i] = product of everything except nums[i]. No division.
//
// Pattern: two passes (prefix, then suffix)
// Plan:
//   1. pass left to right: result[i] = product of everything LEFT of i
//   2. pass right to left: multiply result[i] by the product RIGHT of i
//
// Time:  O(n)
// Space: O(1) extra (the result array is the output)
// ------------------------------------------------------------
function productExceptSelf(nums) {
  const result = new Array(nums.length).fill(1);

  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = left;
    left *= nums[i];
  }

  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= right;
    right *= nums[i];
  }
  return result;
}

console.log(productExceptSelf([1, 2, 3, 4])); // expected: [24, 12, 8, 6]
console.log(productExceptSelf([2, 2, 3])); // expected: [6, 6, 4]
console.log(productExceptSelf([3])); // expected: [1]

/*
EXPLANATION
For [1, 2, 3, 4]:
  index:            0   1   2   3
  product of left:  1   1   2   6
  product of right: 24  12  4   1
  multiply:         24  12  8   6   <- answer

The first pass leaves each slot holding "everything to my left". The second
pass walks backwards, keeping a running "everything to my right", and
multiplies it in. left and right start at 1 because 1 is the neutral value
for multiplication.
If you cannot get this one yet, the brute force is fine: for each i, loop j
and multiply every nums[j] where j !== i. That is O(n²).
*/
