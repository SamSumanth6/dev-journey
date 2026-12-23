// ============================================================
// FULL RECAP, DAY 1: Pattern Challenges (course section 6)
// Newest first: divide and conquer, sliding window,
// multiple pointers, frequency counter.
// Run with: node dsa/revision/02-recap-full/day-01.js
//
// Layout of every problem: Pattern, Plan, Time and Space, code,
// tests, then a short note after the code.
// ============================================================

// ============================================================
// PART A: DIVIDE AND CONQUER
// ============================================================

// ------------------------------------------------------------
// 1. findRotatedIndex
// Pattern: binary search. In a rotated sorted array, ONE HALF is always sorted.
// Plan:
//   1. mid = middle index; if arr[mid] is the target, return mid
//   2. if arr[low] <= arr[mid], the left half is sorted:
//        target inside that range? search left, else search right
//   3. otherwise the right half is sorted: same question
// Time: O(log n)   Space: O(1)
// ------------------------------------------------------------
function findRotatedIndex(arr, num) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === num) return mid;

    if (arr[low] <= arr[mid]) {
      if (arr[low] <= num && num < arr[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else {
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

/*
NOTE (findRotatedIndex)
The question that does the work is "which half is sorted?". arr[low] <= arr[mid]
means there is no wrap-around between low and mid, so the left half is sorted.
Then a range check tells you whether the target is in the sorted half. If not,
it must be in the other half. Each step halves the array: O(log n).
*/

// ------------------------------------------------------------
// 2. sortedFrequency
// Pattern: two binary searches (first position and last position)
// Plan:
//   1. find the first index of num: on a hit, remember it and keep going LEFT
//   2. if none, return -1
//   3. find the last index: on a hit, remember it and keep going RIGHT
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
NOTE (sortedFrequency)
Equal numbers sit together in a sorted array, so count = last - first + 1.
The only difference between the two searches is what happens on a HIT: normal
binary search returns, these keep searching (left for the first copy, right for
the last copy). Not found returns -1, not 0.
*/

// ------------------------------------------------------------
// 3. countZeroes
// Pattern: binary search for the FIRST zero
// Plan:
//   1. mid = middle; if it is 0, remember it and search LEFT for an earlier zero
//   2. if it is 1, search RIGHT
//   3. zeroes = length - index of the first zero (0 if there are none)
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
NOTE (countZeroes)
Counting with a loop is O(n). The array is sorted (1s, then 0s), so once you know
where the zeroes START, the count is just length - that index. Finding the first
zero is a binary search: a 0 in the middle means the first zero is here or to the left.
*/

// ============================================================
// PART B: SLIDING WINDOW
// ============================================================

// ------------------------------------------------------------
// 4. findLongestSubstring
// Pattern: sliding window with a "last seen" record
// Plan:
//   1. start = left edge of the window; lastSeen[char] = last position of char
//   2. for each position i: if char was seen INSIDE the window, move start to
//      just after that earlier position
//   3. update lastSeen; the window length is i - start + 1; keep the maximum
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
NOTE (findLongestSubstring)
The part people forget is `lastSeen[ch] >= start`. A character may have been seen
EARLIER but outside the current window, and then it is not a repeat. "abba" shows
it: at the final 'a', lastSeen['a'] is 0 but start is already 2, so it is ignored.
start only ever moves forward, so nothing is rescanned: O(n).
*/

// ------------------------------------------------------------
// 5. minSubArrayLen
// Pattern: sliding window that grows and shrinks (positive numbers only)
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
NOTE (minSubArrayLen)
It looks like a loop inside a loop, but left only moves forward, so across the
whole run it moves at most n times: O(n), not O(n²). Shrink with `while`, not
`if`: one big new number can make several left items unnecessary at once (the 62).
It only works for positive numbers, because then removing an item always lowers
the sum and adding one always raises it.
*/

// ------------------------------------------------------------
// 6. maxSubarraySum (two ways)
// Pattern: fixed-size sliding window
// Plan (window):
//   1. if the array is shorter than num, return null
//   2. sum the first window; that is the best so far
//   3. slide: add the new item, subtract the item that left, update the best
// ------------------------------------------------------------

// Brute force: Time O(n × num), Space O(1)
function maxSubarraySumBruteForce(arr, num) {
  if (arr.length < num) return null;
  let max = -Infinity;
  for (let i = 0; i + num <= arr.length; i++) {
    let sum = 0;
    for (let j = 0; j < num; j++) {
      sum += arr[i + j];
    }
    max = Math.max(max, sum);
  }
  return max;
}

// Window: Time O(n), Space O(1)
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
console.log(maxSubarraySumBruteForce([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)); // expected: 39
console.log(maxSubarraySumBruteForce([-5, -2, -8], 2)); // expected: -7

/*
NOTE (maxSubarraySum)
The window version does one addition and one subtraction per step instead of
re-adding num items: O(n). The second loop starts at num because indexes
0 to num - 1 already formed the first window.
Start `max` from the FIRST window's sum, never from 0: if every sum is negative,
0 would win and the answer would be wrong.
*/

// ============================================================
// PART C: MULTIPLE POINTERS
// ============================================================

// ------------------------------------------------------------
// 7. isSubsequence
// Pattern: multiple pointers
// Plan:
//   1. i points into str1 (the letter we are waiting for), j scans str2
//   2. when str2[j] matches str1[i], move i forward
//   3. always move j forward
//   4. true if i reached the end of str1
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

/*
NOTE (isSubsequence)
Think of i as "the next letter I am waiting to see". Each time str2 delivers it,
we start waiting for the next one. We never go backwards, so the order is kept.
The empty string is true, because i already equals str1.length before the loop.
*/

// ------------------------------------------------------------
// 8. averagePair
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

/*
NOTE (averagePair)
Same idea as sumZero. Because the array is sorted, an average that is too small
means the LEFT value is too small, so move left up. Too big means the RIGHT value
is too big, so move right down. left < right stops a value pairing with itself.
*/

// ============================================================
// PART D: FREQUENCY COUNTER
// ============================================================

// ------------------------------------------------------------
// 9. findPair (two ways)
// Is there a pair whose difference is n? The sign of n does not matter.
//
// Way 1 plan (frequency counter):
//   1. d = Math.abs(n)
//   2. for each x: if x - d or x + d was seen earlier, return true
//   3. otherwise remember x (check BEFORE adding, so x never pairs with itself)
// Way 2 plan (sort + two pointers):
//   1. sort ascending; i = 0, j = 1
//   2. diff = arr[j] - arr[i]: equal to d: true. too small: j++. too big: i++
//   3. if i catches up with j, push j forward
// ------------------------------------------------------------

// Way 1: Time O(n), Space O(n)
function findPair(arr, n) {
  const d = Math.abs(n);
  const seen = {};
  for (const x of arr) {
    if (x - d in seen || x + d in seen) return true;
    seen[x] = true;
  }
  return false;
}

// Way 2: Time O(n log n), Space O(1) (sorts the input array in place)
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

/*
NOTE (findPair)
The example findPair([4, -2, 3, 10], -6) is true, so the sign of n does not
matter: a difference can be read in either order. Use d = Math.abs(n).
n = 0 means "two equal values": [5, 5] works because the first 5 is already seen
when the second arrives, and [1, 2, 3] never finds a repeat.
Way 2 sorts the input in place, which keeps space at O(1) but changes the
caller's array. Use arr.slice() first if that matters (it costs O(n) space).
*/

// ------------------------------------------------------------
// 10. findAllDuplicates
// Pattern: frequency counter
// Plan:
//   1. count each value as you go
//   2. the moment a count reaches 2, push the value to the result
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
NOTE (findAllDuplicates)
Pushing when the count becomes EXACTLY 2 finds the duplicate and adds each one
only once. The result is in the order of each value's second appearance, which
is fine because the question says order does not matter.
*/

// ------------------------------------------------------------
// 11. constructNote
// Pattern: frequency counter
// Plan:
//   1. if the message is longer than the letters, return false
//   2. count the available letters
//   3. for each message letter, spend one (if none is left, return false)
// Time: O(M + N)   Space: O(N)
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

/*
NOTE (constructNote)
It is validAnagram with one difference: the letters may have extras, so only the
message has to be covered. `!available[ch]` fails both when the letter is missing
and when it ran out ("aa" from "abc": the second 'a' finds the count at 0).
*/

// ------------------------------------------------------------
// 12. areThereDuplicates (two ways)
// `...args` collects all the arguments into an array.
// ------------------------------------------------------------

// Way 1 (frequency counter): Time O(n), Space O(n)
function areThereDuplicates(...args) {
  const seen = {};
  for (const value of args) {
    if (seen[value]) return true;
    seen[value] = true;
  }
  return false;
}

// Way 2 (sort, then compare neighbours): Time O(n log n), Space O(1) extra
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
console.log(areThereDuplicatesPointers("a", "b", "c", "a")); // expected: true

/*
NOTE (areThereDuplicates)
Way 1 is faster but uses more memory. Way 2 uses almost no extra memory but is
slower, because the sort costs O(n log n): the answer to "memory is limited".
Sorting puts equal values next to each other, so one walk comparing neighbours
finds them. The comparator makes the sort work for numbers and strings (the
default sort compares as text, so 10 would come before 2).
*/

// ------------------------------------------------------------
// 13. sameFrequency
// Pattern: frequency counter
// Plan:
//   1. turn both numbers into strings
//   2. if the lengths differ, return false
//   3. count the digits of the first; spend them while walking the second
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
NOTE (sameFrequency)
The inputs are NUMBERS. A number has no .length and cannot be looped over, so
convert with String() first. Always test with the exact input type the problem
states. `!counts[digit]` fails both when the digit never appeared and when it
has been used up.
*/
