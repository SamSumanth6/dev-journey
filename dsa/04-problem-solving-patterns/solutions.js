// ============================================================
// PROBLEM SOLVING PATTERNS: solutions
// Run with: node dsa/04-problem-solving-patterns/solutions.js
// ============================================================

// ------------------------------------------------------------
// 1. CONTAINS DUPLICATE (frequency counter)
// Return true if any value appears at least twice.
//
// Plan:
//   1. make an empty object to remember values seen so far
//   2. loop over nums
//   3.   if the value is already in the object, return true
//   4.   otherwise add it
//   5. if the loop finishes, return false
//
// Time:  O(n), one pass, object lookups are O(1)
// Space: O(n), the object can hold every value
// Before (brute force): O(n²) time, O(1) space
// ------------------------------------------------------------
function containsDuplicate(nums) {
  const seen = {};
  for (const n of nums) {
    if (seen[n]) return true;
    seen[n] = true;
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // expected: false
console.log(containsDuplicate([7])); // expected: false
console.log(containsDuplicate([0, 0])); // expected: true

/*
EXPLANATION (Problem 1)
Instead of comparing every pair, we remember what we've already met.
Checking "have I seen this?" in an object is O(1), so each number costs
one step and the whole function is O(n).
What we gave up: memory. The old version used no extra storage, and this
one stores up to n values. That's the time-space trade-off from Big O.
*/

// ------------------------------------------------------------
// 2. TWO SUM (frequency counter, storing indexes)
// Return the indices of the two numbers that add up to target.
//
// Plan:
//   1. make an object that maps a value to its index
//   2. loop over nums with index i
//   3.   the number we need is target - nums[i]
//   4.   if that number is already in the object, return [its index, i]
//   5.   otherwise store nums[i] -> i
//
// Time:  O(n)
// Space: O(n)
// Before (brute force): O(n²) time, O(1) space
// ------------------------------------------------------------
function twoSum(nums, target) {
  const seen = {};
  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];
    if (needed in seen) {
      return [seen[needed], i];
    }
    seen[nums[i]] = i;
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // expected: [1, 2]
console.log(twoSum([3, 3], 6)); // expected: [0, 1]

/*
EXPLANATION (Problem 2)
For each number, we ask "has the number I need already gone past?".
The object answers in O(1), so we don't need a second loop.
Why `needed in seen` and not `if (seen[needed])`: an index can be 0,
and 0 is falsy, so the second form would miss a match at index 0.
Why we check BEFORE storing: it stops a number from pairing with itself.
With [3, 3] and target 6, the first 3 is stored, and the second 3 finds it.
*/

// ------------------------------------------------------------
// 3. FIRST UNIQUE CHARACTER (frequency counter)
// Return the first character that appears only once, or null.
//
// 1. Understand: case-sensitive; an empty string returns null.
// 2. Examples:
//      "swiss"    -> "w"
//      "aabb"     -> null
//      "leetcode" -> "l"
//      ""         -> null   (edge case)
// 3. Plan:
//      a. count every character in an object
//      b. loop over the string again, in order
//      c. return the first character whose count is 1
//      d. if none, return null
// 4. Code below.
// 5. Look back: two passes, can't do it in one, because we only know a
//    character is unique after seeing the whole string.
//
// Time:  O(n), two separate loops add: n + n
// Space: O(k), k = number of distinct characters
// ------------------------------------------------------------
function firstUniqueChar(str) {
  const counts = {};
  for (const ch of str) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  for (const ch of str) {
    if (counts[ch] === 1) return ch;
  }
  return null;
}

console.log(firstUniqueChar("swiss")); // expected: "w"
console.log(firstUniqueChar("aabb")); // expected: null
console.log(firstUniqueChar("leetcode")); // expected: "l"
console.log(firstUniqueChar("")); // expected: null

/*
EXPLANATION (Problem 3)
The first loop builds the counts. The second loop walks the string in its
ORIGINAL order, so the first character with count 1 is the first unique one.
Looping over the object instead would also work in modern JavaScript for
letters, but object key order isn't something to rely on, so the second
pass over the string is safer.
`(counts[ch] || 0) + 1` means "use the current count, or 0 if there isn't
one yet, then add 1".
*/

// ------------------------------------------------------------
// 4. PRODUCT OF ARRAY EXCEPT SELF (prefix and suffix, no division)
// result[i] = product of every element except nums[i].
//
// Plan:
//   1. result[i] starts as the product of everything LEFT of i
//        (go left to right, keeping a running product)
//   2. then multiply each result[i] by the product of everything RIGHT of i
//        (go right to left, keeping a running product)
//   3. return result
//
// Time:  O(n), two separate loops add
// Space: O(1) extra (result is the output, so it isn't counted)
// Before (brute force): O(n²) time, O(1) extra space
// ------------------------------------------------------------
function productExceptSelf(nums) {
  const result = new Array(nums.length).fill(1);

  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = left; // product of everything to the left of i
    left *= nums[i];
  }

  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= right; // times the product of everything to the right
    right *= nums[i];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4])); // expected: [24, 12, 8, 6]
console.log(productExceptSelf([2, 2, 3])); // expected: [6, 6, 4]
console.log(productExceptSelf([3])); // expected: [1]
console.log(productExceptSelf([0, 0])); // expected: [0, 0]

/*
EXPLANATION (Problem 4)
For [1, 2, 3, 4]:
  index:             0   1   2   3
  product of left:   1   1   2   6     (nothing left of index 0, so 1)
  product of right: 24  12   4   1     (nothing right of index 3, so 1)
  multiply:         24  12   8   6     <- the answer

Pass 1 fills result with the "left" products.
Pass 2 walks backwards and multiplies in the "right" products.
Neither pass divides, and neither re-scans the array for each index,
which is what made the brute force O(n²).
Why start `left` and `right` at 1: it's the neutral value for
multiplication, so the first and last positions work with no special case.
*/
