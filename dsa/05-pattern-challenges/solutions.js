// ============================================================
// PATTERN CHALLENGES (course section 6): reference solutions
// Run with: node dsa/05-pattern-challenges/reference-solutions.js
//
// CONTENTS
//   Part 1  Frequency counter:    sameFrequency, areThereDuplicates,
//                                 constructNote, findAllDuplicates, findPair
//   Part 2  Multiple pointers:    averagePair, isSubsequence
//   Part 3  Sliding window:       maxSubarraySum, minSubArrayLen,
//                                 findLongestSubstring
//   Part 4  Divide and conquer:   countZeroes, sortedFrequency,
//                                 findRotatedIndex
//
// Layout of every problem: Pattern, Plan, Time and Space, code,
// tests, then the EXPLANATION after the code.
// ============================================================

// ============================================================
// PART 1: FREQUENCY COUNTER
// ============================================================

// ------------------------------------------------------------
// 1. sameFrequency
// Do two positive integers have the same digits with the same counts?
//
// Pattern: frequency counter
// Plan:
//   1. turn both numbers into strings
//   2. if the lengths differ, return false
//   3. count the digits of the first number
//   4. walk the second: if a digit is missing or used up, return false
//   5. return true
// Time: O(n), n = number of digits   Space: O(1) (at most 10 digits)
// ------------------------------------------------------------
function sameFrequency(num1, num2) {
  const a = String(num1);
  const b = String(num2);
  if (a.length !== b.length) return false;

  const counts = {};
  for (const digit of a) {
    counts[digit] = (counts[digit] || 0) + 1;
  }
  for (const digit of b) {
    if (!counts[digit]) return false;
    counts[digit]--;
  }
  return true;
}

console.log(sameFrequency(182, 281)); // expected: true
console.log(sameFrequency(34, 14)); // expected: false
console.log(sameFrequency(3589578, 5879385)); // expected: true
console.log(sameFrequency(22, 222)); // expected: false

/*
EXPLANATION (sameFrequency)
The inputs are NUMBERS, and a number has no .length and can't be looped over,
so convert with String() first.
Count the digits of one number, then "spend" them while walking the other.
`!counts[digit]` catches two cases at once: the digit never appeared (undefined)
or it has been used up (0).
Equal lengths are checked first because they make the final answer certain:
if every digit of b was spent from a, and both have the same length, nothing
is left over in a.
*/

// ------------------------------------------------------------
// 2. areThereDuplicates
// Accept any number of arguments. Return true if any value appears twice.
// `...args` collects all the arguments into an array.
//
// Way 1 (frequency counter): Time O(n), Space O(n)
// Way 2 (multiple pointers): Time O(n log n), Space O(1) extra
// ------------------------------------------------------------
function areThereDuplicates(...args) {
  const seen = {};
  for (const value of args) {
    if (seen[value]) return true;
    seen[value] = true;
  }
  return false;
}

function areThereDuplicatesPointers(...args) {
  args.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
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
console.log(areThereDuplicatesPointers(1, 2, 3)); // expected: false
console.log(areThereDuplicatesPointers(1, 2, 2)); // expected: true
console.log(areThereDuplicatesPointers("a", "b", "c", "a")); // expected: true
console.log(areThereDuplicates()); // expected: false

/*
EXPLANATION (areThereDuplicates)
Way 1: remember what you have seen. A lookup in an object is O(1), so one pass
is O(n), and the object can hold n values, so the space is O(n).
Way 2: sort first. After sorting, equal values sit next to each other, so a
single walk comparing neighbours finds them. The sort costs O(n log n), and
we keep no extra storage. That is the answer to "memory is limited".
The comparator (a, b) => ... makes the sort work for numbers and strings.
The default sort() compares everything as text, so 10 would come before 2.
(args is the rest-parameter array, which is made for this call, so sorting it
does not change anything outside the function.)
Trade-off: Way 1 is faster, Way 2 uses less memory.
*/

// ------------------------------------------------------------
// 3. constructNote
// Can the message be built from the given letters? Each letter can be used once.
//
// Pattern: frequency counter
// Plan:
//   1. if the message is longer than the letters, return false
//   2. count the available letters
//   3. for each letter of the message, spend one from the count
//      (if none is left, return false)
//   4. return true
// Time: O(M + N)   Space: O(N), at most 26 keys
// ------------------------------------------------------------
function constructNote(message, letters) {
  if (message.length > letters.length) return false;

  const available = {};
  for (const ch of letters) {
    available[ch] = (available[ch] || 0) + 1;
  }
  for (const ch of message) {
    if (!available[ch]) return false;
    available[ch]--;
  }
  return true;
}

console.log(constructNote("aa", "abc")); // expected: false
console.log(constructNote("abc", "dcba")); // expected: true
console.log(constructNote("aabbcc", "bcabcaddff")); // expected: true
console.log(constructNote("", "abc")); // expected: true
console.log(constructNote("abc", "")); // expected: false

/*
EXPLANATION (constructNote)
This is validAnagram with one difference: the letters may have extras. In an
anagram both strings must be used up exactly, here only the message must be
covered.
Build the "stock" of letters first, then spend from it. `!available[ch]` fails
both when the letter is missing and when it ran out ("aa" from "abc": the
second 'a' finds the count at 0).
The length check at the top is an early exit, not a requirement.
An empty message is always buildable, so it returns true.
*/

// ------------------------------------------------------------
// 4. findAllDuplicates
// Return the values that appear twice. (Order does not matter.)
//
// Pattern: frequency counter
// Plan:
//   1. count each value as you go
//   2. the moment a count reaches 2, push the value to the result
//   3. return the result
// Time: O(n)   Space: O(n)
// ------------------------------------------------------------
function findAllDuplicates(arr) {
  const counts = {};
  const result = [];
  for (const num of arr) {
    counts[num] = (counts[num] || 0) + 1;
    if (counts[num] === 2) {
      result.push(num);
    }
  }
  return result;
}

console.log(findAllDuplicates([4, 3, 2, 7, 8, 2, 3, 1])); // expected: [2, 3]
console.log(findAllDuplicates([4, 3, 2, 1, 0])); // expected: []
console.log(findAllDuplicates([4, 3, 2, 1, 0, 1, 2, 3])); // expected: [1, 2, 3]

/*
EXPLANATION (findAllDuplicates)
Pushing when the count becomes exactly 2 does two jobs: it finds the duplicate,
and it makes sure each duplicate is added once. (If a value appeared three
times, the count passes through 2 only once, so it is still added only once.)
The result comes out in the order of each value's second appearance, which is
why the question says the order does not matter.
One pass: O(n). The counts object can hold n values: O(n) space.
*/

// ------------------------------------------------------------
// 5. findPair
// Unsorted array and a number n: is there a pair whose difference is n?
// The sign of n does not matter: the pair (4, 10) gives 6 and also -6.
//
// Part 1 (frequency counter): Time O(n), Space O(n)
// Part 2 (sort + two pointers): Time O(n log n), Space O(1)
// ------------------------------------------------------------

// Part 1
// Plan:
//   1. d = absolute value of n
//   2. for each number x: if x - d or x + d was seen earlier, return true
//   3. otherwise remember x
function findPair(arr, n) {
  const d = Math.abs(n);
  const seen = {};
  for (const x of arr) {
    if (x - d in seen || x + d in seen) return true;
    seen[x] = true;
  }
  return false;
}

// Part 2
// Plan:
//   1. sort ascending (this changes the input array)
//   2. i and j start at 0 and 1; diff = arr[j] - arr[i]
//   3. diff equals d: true. diff too small: j++. diff too big: i++
function findPairSorted(arr, n) {
  const d = Math.abs(n);
  arr.sort((a, b) => a - b);
  let i = 0;
  let j = 1;
  while (j < arr.length) {
    const diff = arr[j] - arr[i];
    if (diff === d) return true;
    if (diff < d) {
      j++;
    } else {
      i++;
      if (i === j) j++;
    }
  }
  return false;
}

console.log(findPair([6, 1, 4, 10, 2, 4], 2)); // expected: true
console.log(findPair([8, 6, 2, 4, 1, 0, 2, 5, 13], 1)); // expected: true
console.log(findPair([4, -2, 3, 10], -6)); // expected: true
console.log(findPair([6, 1, 4, 10, 2, 4], 22)); // expected: false
console.log(findPair([], 0)); // expected: false
console.log(findPair([5, 5], 0)); // expected: true
console.log(findPair([-4, 4], -8)); // expected: true
console.log(findPair([-4, 4], 8)); // expected: true
console.log(findPair([1, 3, 4, 6], -2)); // expected: true
console.log(findPair([0, 1, 3, 4, 6], -2)); // expected: true
console.log(findPair([1, 2, 3], 0)); // expected: false
console.log(findPairSorted([6, 1, 4, 10, 2, 4], 2)); // expected: true
console.log(findPairSorted([5, 5], 0)); // expected: true
console.log(findPairSorted([1, 2, 3], 0)); // expected: false
console.log(findPairSorted([4, -2, 3, 10], -6)); // expected: true
console.log(findPairSorted([], 0)); // expected: false

/*
EXPLANATION (findPair)
Read the examples carefully: findPair([4, -2, 3, 10], -6) is true, so n = -6
works as well as 6. A difference between two numbers can be read in either
order, so we use d = Math.abs(n).

Part 1: for each x, a partner exists if x - d or x + d was already seen. We
check BEFORE adding x, so a number never pairs with itself.
n = 0 means "two equal values": [5, 5] works because the first 5 is already
seen when the second arrives, while [1, 2, 3] never finds a repeat.
`x - d in seen` works because arithmetic binds tighter than `in`.

Part 2: after sorting, the difference arr[j] - arr[i] only grows when j moves
right and only shrinks when i moves right. So: too small, move j. Too big,
move i. If i catches up with j, push j forward so the same element is never
paired with itself.
It sorts the input array in place. That keeps space at O(1), but it changes
the caller's array. Use arr.slice() first if that matters (it costs O(n) space).
*/

// ============================================================
// PART 2: MULTIPLE POINTERS
// ============================================================

// ------------------------------------------------------------
// 6. averagePair
// Sorted array and a target average: does any pair average to the target?
//
// Pattern: multiple pointers (one at each end, move inward)
// Plan:
//   1. left = 0, right = last index
//   2. avg = (arr[left] + arr[right]) / 2
//   3. avg equals target: true. too small: left++. too big: right--
// Time: O(n)   Space: O(1)
// ------------------------------------------------------------
function averagePair(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const avg = (arr[left] + arr[right]) / 2;
    if (avg === target) return true;
    if (avg < target) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}

console.log(averagePair([1, 2, 3], 2.5)); // expected: true
console.log(averagePair([1, 3, 3, 5, 6, 7, 10, 12, 19], 8)); // expected: true
console.log(averagePair([-1, 0, 3, 4, 5, 6], 4.1)); // expected: false
console.log(averagePair([], 4)); // expected: false
console.log(averagePair([5], 5)); // expected: false

/*
EXPLANATION (averagePair)
Same idea as sumZero. Because the array is sorted, an average that is too small
means the LEFT value is too small, so move left up. Too big means the RIGHT
value is too big, so move right down. Each pointer moves one way, so there are
at most n steps.
left < right makes sure a value is never paired with itself, which is why a
single-element array returns false.
Empty array: right is -1, so the loop never runs and we return false.
*/

// ------------------------------------------------------------
// 7. isSubsequence
// Do the characters of str1 appear in str2 in the same order?
// (They do not need to be next to each other.)
//
// Pattern: multiple pointers
// Plan:
//   1. i points into str1 (the letter we are waiting for), j scans str2
//   2. when str2[j] matches str1[i], move i forward
//   3. always move j forward
//   4. the answer is true if i reached the end of str1
// Time: O(N + M)   Space: O(1)
// ------------------------------------------------------------
function isSubsequence(str1, str2) {
  let i = 0;
  let j = 0;
  while (i < str1.length && j < str2.length) {
    if (str1[i] === str2[j]) {
      i++;
    }
    j++;
  }
  return i === str1.length;
}

console.log(isSubsequence("hello", "hello world")); // expected: true
console.log(isSubsequence("sing", "sting")); // expected: true
console.log(isSubsequence("abc", "abracadabra")); // expected: true
console.log(isSubsequence("abc", "acb")); // expected: false
console.log(isSubsequence("", "abc")); // expected: true
console.log(isSubsequence("abc", "")); // expected: false

/*
EXPLANATION (isSubsequence)
Think of i as "the next letter I am waiting to see" and j as a scan through
str2. Each time str2 delivers that letter, we start waiting for the next one.
We only move forward, so the order is kept. Trace "abc" in "acb":
  j=0 'a' matches, so i=1 (now waiting for 'b')
  j=1 'c' is not 'b', so skip it (the 'c' we will need later has now gone past)
  j=2 'b' matches, so i=2 (now waiting for 'c')
  str2 is finished and i is 2, not 3, so the answer is false.
Each pointer moves at most once per step: O(N + M) time, O(1) space.
The empty string is true, because i already equals str1.length before the loop.
*/

// ============================================================
// PART 3: SLIDING WINDOW
// ============================================================

// ------------------------------------------------------------
// 8. maxSubarraySum
// Maximum sum of `num` consecutive elements, or null if the array is shorter.
//
// Pattern: fixed-size sliding window
// Plan:
//   1. if the array is shorter than num, return null
//   2. sum the first window; that is the best so far
//   3. slide: add the new item, subtract the one that left, update the best
// Time: O(n)   Space: O(1)
// ------------------------------------------------------------
function maxSubarraySum(arr, num) {
  if (arr.length < num) return null;

  let windowSum = 0;
  for (let i = 0; i < num; i++) {
    windowSum += arr[i];
  }
  let max = windowSum;

  for (let i = num; i < arr.length; i++) {
    windowSum = windowSum - arr[i - num] + arr[i];
    max = Math.max(max, windowSum);
  }
  return max;
}

console.log(maxSubarraySum([100, 200, 300, 400], 2)); // expected: 700
console.log(maxSubarraySum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)); // expected: 39
console.log(maxSubarraySum([-3, 4, 0, -2, 6, -1], 2)); // expected: 5
console.log(maxSubarraySum([3, -2, 7, -4, 1, -1, 4, -2, 1], 2)); // expected: 5
console.log(maxSubarraySum([2, 3], 3)); // expected: null
console.log(maxSubarraySum([-5, -2, -8], 2)); // expected: -7

/*
EXPLANATION (maxSubarraySum)
Instead of re-adding num items for every position (O(n × num)), keep the
current window's sum and update it: add the item entering, subtract the item
leaving. One addition and one subtraction per step: O(n).
The second loop starts at num because indexes 0 to num - 1 already formed the
first window.
max starts as the FIRST window's sum, never 0. If every sum is negative (the
last test), starting at 0 would return 0, which is not a real window sum.
*/

// ------------------------------------------------------------
// 9. minSubArrayLen
// Smallest length of a contiguous subarray with sum >= target, or 0.
// (All numbers are positive.)
//
// Pattern: sliding window that grows and shrinks
// Plan:
//   1. right expands the window by adding arr[right]
//   2. while the sum is big enough: record the length, then shrink from left
//   3. return the smallest length found (0 if none)
// Time: O(n)   Space: O(1)
// ------------------------------------------------------------
function minSubArrayLen(arr, target) {
  let left = 0;
  let sum = 0;
  let minLen = Infinity;

  for (let right = 0; right < arr.length; right++) {
    sum += arr[right];
    while (sum >= target) {
      minLen = Math.min(minLen, right - left + 1);
      sum -= arr[left];
      left++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
}

console.log(minSubArrayLen([2, 3, 1, 2, 4, 3], 7)); // expected: 2
console.log(minSubArrayLen([2, 1, 6, 5, 4], 9)); // expected: 2
console.log(minSubArrayLen([3, 1, 7, 11, 2, 9, 8, 21, 62, 33, 19], 52)); // expected: 1
console.log(minSubArrayLen([1, 4, 16, 22, 5, 7, 8, 9, 10], 39)); // expected: 3
console.log(minSubArrayLen([1, 4, 16, 22, 5, 7, 8, 9, 10], 55)); // expected: 5
console.log(minSubArrayLen([4, 3, 3, 8, 1, 2, 3], 11)); // expected: 2
console.log(minSubArrayLen([1, 4, 16, 22, 5, 7, 8, 9, 10], 95)); // expected: 0

/*
EXPLANATION (minSubArrayLen)
The window is arr[left..right]. Grow it by moving right until the sum is large
enough. Then shrink it from the left for as long as it STAYS large enough,
recording the smallest length each time.
It looks like a loop inside a loop, but left only ever moves forward, so across
the whole run it moves at most n times. Together that is O(n), not O(n²).
It only works because the numbers are positive: removing an item always lowers
the sum, and adding one always raises it. With negatives that breaks.
The window must be shrunk with `while`, not `if`: one new big number can make
several of the left items unnecessary at once (the 62 in the third test).
*/

// ------------------------------------------------------------
// 10. findLongestSubstring
// Length of the longest substring with all distinct characters.
//
// Pattern: sliding window with a "last seen" record
// Plan:
//   1. start = left edge of the window; lastSeen = where each char was last seen
//   2. for each position i: if the character was seen INSIDE the window,
//      move start to just after that earlier position
//   3. record lastSeen[char] = i
//   4. the window length is i - start + 1; keep the maximum
// Time: O(n)   Space: O(k), k = distinct characters
// ------------------------------------------------------------
function findLongestSubstring(str) {
  let longest = 0;
  let start = 0;
  const lastSeen = {};

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch in lastSeen && lastSeen[ch] >= start) {
      start = lastSeen[ch] + 1;
    }
    lastSeen[ch] = i;
    longest = Math.max(longest, i - start + 1);
  }
  return longest;
}

console.log(findLongestSubstring("")); // expected: 0
console.log(findLongestSubstring("rithmschool")); // expected: 7
console.log(findLongestSubstring("thisisawesome")); // expected: 6
console.log(findLongestSubstring("thecatinthehat")); // expected: 7
console.log(findLongestSubstring("bbbbbb")); // expected: 1
console.log(findLongestSubstring("longestsubstring")); // expected: 8
console.log(findLongestSubstring("thisishowwedoit")); // expected: 6
console.log(findLongestSubstring("abba")); // expected: 2

/*
EXPLANATION (findLongestSubstring)
The window is str[start..i] and always contains distinct characters. When the
new character was already in the window, we jump start to just after its
previous position. We never move start backwards, and we never rescan.
`lastSeen[ch] >= start` is the part people forget. A character may have been
seen EARLIER but outside the current window, and then it is not a repeat.
"abba" shows it: at the final 'a', lastSeen['a'] is 0, but start has already
moved to 2 (because of the second 'b'), so the old 'a' is outside the window
and the answer is 2, not 1. Without that check you would shrink the window
by mistake.
*/

// ============================================================
// PART 4: DIVIDE AND CONQUER
// ============================================================

// ------------------------------------------------------------
// 11. countZeroes
// Array of 1s followed by 0s. Count the zeroes.
//
// Pattern: binary search for the FIRST zero
// Plan:
//   1. low = 0, high = last index, first = -1 (nothing found yet)
//   2. look at the middle: if it is 0, remember it and search the LEFT half
//      for an earlier zero; if it is 1, search the RIGHT half
//   3. zeroes = length - index of the first zero (0 if none)
// Time: O(log n)   Space: O(1)
// ------------------------------------------------------------
function countZeroes(arr) {
  let low = 0;
  let high = arr.length - 1;
  let first = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === 0) {
      first = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return first === -1 ? 0 : arr.length - first;
}

console.log(countZeroes([1, 1, 1, 1, 0, 0])); // expected: 2
console.log(countZeroes([1, 0, 0, 0, 0])); // expected: 4
console.log(countZeroes([0, 0, 0])); // expected: 3
console.log(countZeroes([1, 1, 1, 1])); // expected: 0
console.log(countZeroes([])); // expected: 0

/*
EXPLANATION (countZeroes)
Counting from the start would be O(n). But the array is sorted (1s then 0s),
so once we know WHERE the zeroes start, the count is just length - that index.
Finding the first zero is a binary search: at the middle, a 0 means the first
zero is here or further left, so remember it and keep looking left. A 1 means
the first zero must be to the right.
Each step halves the search area: O(log n).
`first` stays -1 when there are no zeroes, which gives 0.
*/

// ------------------------------------------------------------
// 12. sortedFrequency
// Sorted array and a number: how many times does it appear? (-1 if never.)
//
// Pattern: two binary searches, for the FIRST and the LAST position
// Plan:
//   1. find the first index of num (search left even after a hit)
//   2. if there is none, return -1
//   3. find the last index of num (search right even after a hit)
//   4. count = last - first + 1
// Time: O(log n)   Space: O(1)
// ------------------------------------------------------------
function firstIndex(arr, num) {
  let low = 0;
  let high = arr.length - 1;
  let found = -1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === num) {
      found = mid;
      high = mid - 1;
    } else if (arr[mid] < num) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return found;
}

function lastIndex(arr, num) {
  let low = 0;
  let high = arr.length - 1;
  let found = -1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === num) {
      found = mid;
      low = mid + 1;
    } else if (arr[mid] < num) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return found;
}

function sortedFrequency(arr, num) {
  const first = firstIndex(arr, num);
  if (first === -1) return -1;
  return lastIndex(arr, num) - first + 1;
}

console.log(sortedFrequency([1, 1, 2, 2, 2, 2, 3], 2)); // expected: 4
console.log(sortedFrequency([1, 1, 2, 2, 2, 2, 3], 3)); // expected: 1
console.log(sortedFrequency([1, 1, 2, 2, 2, 2, 3], 1)); // expected: 2
console.log(sortedFrequency([1, 1, 2, 2, 2, 2, 3], 4)); // expected: -1
console.log(sortedFrequency([], 4)); // expected: -1

/*
EXPLANATION (sortedFrequency)
Counting with a loop is O(n). In a sorted array all copies of a number sit
together, so the count is (last position) - (first position) + 1. Both
positions come from binary searches, so the whole thing is O(log n).
The only difference between the two searches is what happens on a HIT.
Normal binary search returns at once. Here we remember the position and keep
searching: left for the first copy, right for the last copy.
Not found returns -1 (not 0), as the question asks.
Two separate searches add up (log n + log n), which is still O(log n).
*/

// ------------------------------------------------------------
// 13. findRotatedIndex
// A sorted array that was rotated (e.g. [6,7,8,9,1,2,3,4]). Find a value's
// index, or -1. Values are distinct.
//
// Pattern: binary search, using the fact that ONE half is always sorted
// Plan:
//   1. take the middle; if it is the target, return it
//   2. if the left half (low..mid) is sorted: is the target inside that range?
//      yes: search left. no: search right
//   3. otherwise the right half (mid..high) is sorted: same question
// Time: O(log n)   Space: O(1)
// ------------------------------------------------------------
function findRotatedIndex(arr, num) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === num) return mid;

    if (arr[low] <= arr[mid]) {
      // left half is sorted
      if (arr[low] <= num && num < arr[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else {
      // right half is sorted
      if (arr[mid] < num && num <= arr[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
  }
  return -1;
}

console.log(findRotatedIndex([3, 4, 1, 2], 4)); // expected: 1
console.log(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 8)); // expected: 2
console.log(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 3)); // expected: 6
console.log(findRotatedIndex([37, 44, 66, 102, 10, 22], 14)); // expected: -1
console.log(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 12)); // expected: -1
console.log(findRotatedIndex([11, 12, 13, 14, 15, 16, 3, 5, 7, 9], 16)); // expected: 5
console.log(findRotatedIndex([1, 2, 3, 4], 3)); // expected: 2
console.log(findRotatedIndex([5], 5)); // expected: 0
console.log(findRotatedIndex([], 5)); // expected: -1

/*
EXPLANATION (findRotatedIndex)
A rotated array is two sorted runs glued together, so plain binary search
fails. The trick: wherever you cut it in the middle, AT LEAST ONE HALF is
still perfectly sorted, and you can tell which one:
  arr[low] <= arr[mid]  means the left half is sorted (no wrap-around in it).
Then ask whether the target lies inside the sorted half's range. If it does,
search that half. If it does not, it can only be in the other half. Either way
we throw away half the array each step: O(log n).
The checks use <= on one side and < on the other so the middle (already
checked) is excluded exactly once.
`arr[low] <= arr[mid]` uses <=, not <, because with two elements low and mid
are the same position and the "left half" is a single sorted element.
Assumes distinct values, as in the examples.
*/
