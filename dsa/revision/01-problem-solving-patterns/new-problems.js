// ============================================================
// REVISION 01: PROBLEM SOLVING PATTERNS
// Part 2: new problems
// Run with: node dsa/revision/01-problem-solving-patterns/new-problems.js
// ============================================================

// ------------------------------------------------------------
// 5. sameFrequency
// Given two positive integers, return true if they have the same
// digits with the same frequency.
//
// Pattern: frequency counter
// Plan:
//   1. turn both numbers into strings
//   2. if the lengths differ, return false
//   3. count the digits of the first number
//   4. walk the second number: if a digit is missing or used up, return false
//   5. return true
//
// Time:  O(n)  (n = number of digits)
// Space: O(k)  (k <= 10 digits)
// ------------------------------------------------------------
function sameFrequency(num1, num2) {
  const a = String(num1);
  const b = String(num2);
  if (a.length !== b.length) return false;

  const counts = {};
  for (const d of a) counts[d] = (counts[d] || 0) + 1;
  for (const d of b) {
    if (!counts[d]) return false;
    counts[d]--;
  }
  return true;
}

console.log(sameFrequency(182, 281)); // expected: true
console.log(sameFrequency(34, 14)); // expected: false
console.log(sameFrequency(3589578, 5879385)); // expected: true
console.log(sameFrequency(22, 222)); // expected: false

/*
EXPLANATION
Your logic was right, but the problem gives NUMBERS, and you tested with
strings ("182"). With a real number, 182.length is undefined and
`for (let v of 182)` throws "is not iterable". String(num) fixes it.
Always test with the exact input type the problem states.
The two-counter version works, but one counter is enough: count the first,
then subtract for the second. Less memory, and the check "!counts[d]" catches
both a missing digit and a used-up digit.
*/

// ------------------------------------------------------------
// 6. areThereDuplicates (variable number of arguments)
// Return true if any argument appears twice.
//
// `...args` is the rest parameter: it collects all the arguments into an array.
// ------------------------------------------------------------

// Way 1: frequency counter
// Time: O(n)   Space: O(n)
function areThereDuplicates(...args) {
  const seen = {};
  for (const val of args) {
    if (seen[val]) return true;
    seen[val] = true;
  }
  return false;
}

// Way 2: multiple pointers (sort first, then compare neighbours)
// Time: O(n log n) because of the sort   Space: O(1) extra
function areThereDuplicatesPointers(...args) {
  args.sort();
  let i = 0;
  for (let j = 1; j < args.length; j++) {
    if (args[i] === args[j]) return true;
    i++;
  }
  return false;
}

console.log(areThereDuplicates(1, 2, 3)); // expected: false
console.log(areThereDuplicates(1, 2, 2)); // expected: true
console.log(areThereDuplicates("a", "b", "c", "a")); // expected: true
console.log(areThereDuplicatesPointers(1, 2, 2)); // expected: true
console.log(areThereDuplicatesPointers(1, 2, 3)); // expected: false

/*
EXPLANATION
Way 1 is faster (O(n)) but uses more memory. Way 2 uses almost no extra
memory but is slower, because sorting costs O(n log n).
That is the time-space trade-off again: pick by what matters more.
Note: the default sort() compares values as strings. That is fine for
finding duplicates (equal values still end up next to each other), but it
would not sort numbers numerically.
A one-line version also exists: new Set(args).size !== args.length
*/

// ------------------------------------------------------------
// 7. isSubsequence
// Return true if the characters of str1 appear in str2 in the same
// order, not necessarily next to each other.
//
// Pattern: multiple pointers
// Plan:
//   1. i points into str1 (the letter we are waiting for)
//   2. loop j over str2
//   3. if str2[j] equals str1[i], move i forward
//   4. if i reaches the end of str1, return true
//   5. otherwise return false
//
// Time:  O(n + m)   (one pass over str2)
// Space: O(1)
// ------------------------------------------------------------
function isSubsequence(str1, str2) {
  if (str1.length === 0) return true;
  let i = 0;
  for (let j = 0; j < str2.length; j++) {
    if (str2[j] === str1[i]) i++;
    if (i === str1.length) return true;
  }
  return false;
}

console.log(isSubsequence("hello", "hello world")); // expected: true
console.log(isSubsequence("sing", "sting")); // expected: true
console.log(isSubsequence("abc", "abracadabra")); // expected: true
console.log(isSubsequence("abc", "acb")); // expected: false
console.log(isSubsequence("", "abc")); // expected: true (empty edge case)

/*
EXPLANATION
Think of i as "the next letter I am waiting to see". j scans through str2.
Each time str2 delivers that letter, we start waiting for the next one.
If we have seen every letter in order, the answer is true.
We only ever move forward, so the order is kept and we never go back.
*/

// ------------------------------------------------------------
// 8. averagePair
// Given a SORTED array, return true if any pair averages to the target.
//
// Pattern: multiple pointers (one at each end, move inward)
// Plan:
//   1. left = 0, right = last index
//   2. average = (arr[left] + arr[right]) / 2
//   3. equal to target: return true
//   4. too small: left++   too big: right--
//   5. return false when the pointers meet
//
// Time:  O(n)
// Space: O(1)
// ------------------------------------------------------------
function averagePair(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const avg = (arr[left] + arr[right]) / 2;
    if (avg === target) return true;
    if (avg < target) left++;
    else right--;
  }
  return false;
}

console.log(averagePair([1, 2, 3], 2.5)); // expected: true
console.log(averagePair([1, 3, 3, 5, 6, 7, 10, 12, 19], 8)); // expected: true
console.log(averagePair([-1, 0, 3, 4, 5, 6], 4.1)); // expected: false
console.log(averagePair([], 4)); // expected: false

/*
EXPLANATION
Same idea as sumZero. Because the array is sorted, an average that is too
small means the left value is too small, so move left up. An average that is
too big means the right value is too big, so move right down.
Empty array: right is -1, so left < right is false at once, and we return false.
*/

// ------------------------------------------------------------
// 9. Find the bug: maxSum
// Return the maximum sum of k consecutive items.
//
// Pattern: sliding window
// Time:  O(n)
// Space: O(1)
// ------------------------------------------------------------
// THE BUGGY VERSION:
//   let max = 0;
//   ... the first window's sum is never compared with max
// maxSum([-5, -2, -8, -1], 2) returned 0, but the answer is -7.
// maxSum([1, 2, 3], 3) returned 0, but the answer is 6.
function maxSum(arr, k) {
  if (arr.length < k) return null;

  let sum = 0;
  for (let i = 0; i < k; i++) sum += arr[i];
  let max = sum; // start from the FIRST window's sum

  for (let i = k; i < arr.length; i++) {
    sum += arr[i] - arr[i - k];
    max = Math.max(max, sum);
  }
  return max;
}

console.log(maxSum([-5, -2, -8, -1], 2)); // expected: -7
console.log(maxSum([1, 2, 3], 3)); // expected: 6
console.log(maxSum([4, 2, 1, 6], 1)); // expected: 6
console.log(maxSum([2, 3], 3)); // expected: null

/*
EXPLANATION
Two problems in the buggy version, both from `max = 0`:
 1. If every sum is negative, 0 beats all of them, so the answer is wrong.
    0 is not a real window sum. A running maximum must start from a real value.
 2. The first window is computed but never compared with max, so when the
    first window IS the best (like [1, 2, 3] with k = 3), it is lost.
The fix: after building the first window, set max = sum. (Or start max at
-Infinity and compare inside the loop.)
Rule to remember: never start a running max at 0 unless 0 is a valid answer.
*/

// ------------------------------------------------------------
// 10. minSubArrayLen (bonus)
// Given an array of POSITIVE integers and a target, return the length of the
// smallest contiguous subarray whose sum is >= target, or 0 if none exists.
//
// Pattern: sliding window with a window that grows and shrinks
// Plan:
//   1. right expands the window by adding nums[right]
//   2. while the sum is big enough: record the length, then shrink from the left
//   3. return the smallest length (0 if it never happened)
//
// Time:  O(n)  (each item enters once and leaves once)
// Space: O(1)
// ------------------------------------------------------------
function minSubArrayLen(nums, target) {
  let left = 0;
  let sum = 0;
  let minLen = Infinity;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      minLen = Math.min(minLen, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
}

console.log(minSubArrayLen([2, 3, 1, 2, 4, 3], 7)); // expected: 2
console.log(minSubArrayLen([1, 4, 4], 6)); // expected: 2
console.log(minSubArrayLen([1, 2, 3], 100)); // expected: 0

/*
EXPLANATION
The window is nums[left..right]. Grow it by moving right until the sum is
large enough. Then shrink it from the left for as long as it stays large
enough, recording the smallest length each time.
It looks like a loop inside a loop, but left only moves forward, so it moves
at most n times in total. Together that is O(n), not O(n²).
This only works because the numbers are POSITIVE: removing an item always
lowers the sum, adding one always raises it. With negatives, that breaks.
*/
