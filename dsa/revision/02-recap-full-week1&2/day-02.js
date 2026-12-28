// ============================================================
// FULL RECAP, DAY 2: everything older (newest first)
// Patterns (section 5), Approach (3), Arrays and Objects (2), Big O (1)
// Run with: node dsa/revision/02-recap-full/day-02.js
//
// Layout of every problem: Pattern, Plan, Time and Space, code,
// tests, then a short note after the code.
// ============================================================

// ============================================================
// PART A: PROBLEM SOLVING PATTERNS (course section 5)
// ============================================================

// ------------------------------------------------------------
// 1. search (two ways)
// Pattern: divide and conquer (binary search), needs SORTED data
// Plan (binary):
//   1. min = 0, max = last index
//   2. look at the middle: too small, search the right half; too big, the left
//   3. found: return the index; the range is empty: return -1
// ------------------------------------------------------------

// Linear: Time O(n), Space O(1)
function searchLinear(arr, val) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) return i;
  }
  return -1;
}

// Binary: Time O(log n), Space O(1)
function search(arr, val) {
  let min = 0;
  let max = arr.length - 1;
  while (min <= max) {
    const middle = Math.floor((min + max) / 2);
    if (arr[middle] < val) {
      min = middle + 1;
    } else if (arr[middle] > val) {
      max = middle - 1;
    } else {
      return middle;
    }
  }
  return -1;
}

console.log(search([1, 2, 3, 4, 5, 6], 4)); // expected: 3
console.log(search([1, 2, 3, 4, 5, 6], 6)); // expected: 5
console.log(search([1, 2, 3, 4, 5, 6], 11)); // expected: -1
console.log(search([], 1)); // expected: -1
console.log(searchLinear([1, 2, 3, 4, 5, 6], 4)); // expected: 3

/*
NOTE (search)
Each step throws away half of what is left, so 1,000,000 items take about 20
steps. The loop uses <=: with <, a range of one item would be skipped.
min = middle + 1 and max = middle - 1 skip the middle, which was already checked.
It needs SORTED data: without order, discarding half is a guess.
*/

// ------------------------------------------------------------
// 2. countUniqueValues
// Pattern: multiple pointers (i trails, j scouts ahead), SORTED array
// Plan:
//   1. empty array: return 0
//   2. i = 0; j scans from 1
//   3. when arr[j] differs from arr[i]: i++ and copy arr[j] into arr[i]
//   4. the answer is i + 1
// Time: O(n)   Space: O(1)
// ------------------------------------------------------------
function countUniqueValues(arr) {
  if (arr.length === 0) return 0;

  let i = 0;
  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }
  return i + 1;
}

console.log(countUniqueValues([1, 1, 1, 1, 1, 2])); // expected: 2
console.log(countUniqueValues([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13])); // expected: 7
console.log(countUniqueValues([])); // expected: 0
console.log(countUniqueValues([-2, -1, -1, 0, 1])); // expected: 4

/*
NOTE (countUniqueValues)
i marks the last unique value found. When j finds a different value, i moves up
and takes it. The answer is i + 1 because i is an index, not a count. Handle the
empty array first, or i + 1 would wrongly return 1.
This changes the input array. To avoid that, start a counter at 1 and add 1
whenever arr[j] !== arr[j - 1].
*/

// ------------------------------------------------------------
// 3. sumZero (two ways)
// Pattern: multiple pointers (one at each end, move inward), SORTED array
// Plan (pointers):
//   1. left = 0, right = last index
//   2. sum = arr[left] + arr[right]
//   3. 0: return the pair. positive: right--. negative: left++
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function sumZeroBruteForce(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === 0) return [arr[i], arr[j]];
    }
  }
}

// Pointers: Time O(n), Space O(1)
function sumZero(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === 0) {
      return [arr[left], arr[right]];
    } else if (sum > 0) {
      right--;
    } else {
      left++;
    }
  }
}

console.log(sumZero([-3, -2, -1, 0, 1, 2, 3])); // expected: [-3, 3]
console.log(sumZero([-2, 0, 1, 3])); // expected: undefined
console.log(sumZero([1, 2, 3])); // expected: undefined
console.log(sumZeroBruteForce([-3, -2, -1, 0, 1, 2, 3])); // expected: [-3, 3]

/*
NOTE (sumZero)
Sorted order tells you which pointer to move. A positive sum means the right
value is too large, so right--. A negative sum means the left value is too
small, so left++. Each pointer moves one way, so there are at most n steps.
left < right stops a value from pairing with itself.
*/

// ------------------------------------------------------------
// 4. validAnagram
// Pattern: frequency counter
// Plan:
//   1. if the lengths differ, return false
//   2. count the letters of the first string
//   3. walk the second: if a letter is missing or used up, return false
//   4. otherwise subtract 1 and go on; return true at the end
// Time: O(n)   Space: O(k), k = distinct characters
// ------------------------------------------------------------
function validAnagram(a, b) {
  if (a.length !== b.length) return false;

  const counts = {};
  for (const ch of a) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  for (const ch of b) {
    if (!counts[ch]) return false;
    counts[ch]--;
  }
  return true;
}

console.log(validAnagram("", "")); // expected: true
console.log(validAnagram("aaz", "zza")); // expected: false
console.log(validAnagram("anagram", "nagaram")); // expected: true
console.log(validAnagram("rat", "car")); // expected: false
console.log(validAnagram("awesome", "awesom")); // expected: false
console.log(validAnagram("qwerty", "qeywrt")); // expected: true
console.log(validAnagram("texttwisttime", "timetwisttext")); // expected: true

/*
NOTE (validAnagram)
The length check is a cheap early exit. `!counts[ch]` catches two cases at once:
the letter was never in the first string (undefined), or its count is used up (0).
"aaz" vs "zza": the first has two a's, the second has one, so the second 'z'
finds nothing left. Two separate loops add: n + n = O(n).
*/

// ------------------------------------------------------------
// 5. same (two ways)
// Is every value of arr1 matched by its SQUARE in arr2, with the same frequency?
// Pattern: frequency counter
// Plan (counter of squares):
//   1. if the lengths differ, return false
//   2. count the SQUARES of the first array (not the values themselves)
//   3. walk the second array: each value must still be in the count; spend it
//   4. true at the end (equal lengths mean nothing is left over)
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1) extra (it changes arr2)
function sameBruteForce(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    const correctIndex = arr2.indexOf(arr1[i] ** 2);
    if (correctIndex === -1) return false;
    arr2.splice(correctIndex, 1);
  }
  return true;
}

// Counter of squares: Time O(n), Space O(n)
function same(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;

  const counts = {};
  for (const val of arr1) {
    counts[val ** 2] = (counts[val ** 2] || 0) + 1;
  }
  for (const val of arr2) {
    if (!counts[val]) return false;
    counts[val]--;
  }
  return true;
}

console.log(same([1, 2, 3], [4, 1, 9])); // expected: true
console.log(same([1, 2, 3], [1, 9])); // expected: false
console.log(same([1, 2, 1], [4, 4, 1])); // expected: false
console.log(same([-2, 2], [4, 4])); // expected: true
console.log(same([3, -2, -3], [10, 4, 9])); // expected: false
console.log(sameBruteForce([1, 2, 3], [4, 1, 9])); // expected: true
console.log(sameBruteForce([1, 2, 1], [4, 4, 1])); // expected: false

/*
NOTE (same)
Brute force: the loop runs n times and indexOf and splice each cost up to n
inside it, so O(n²). It also damages arr2 (splice removes items).
Counter of squares: count the SQUARES of arr1, then spend them while walking arr2.
Two separate loops add up to O(n), at the cost of O(n) memory.
[1, 2, 1] vs [4, 4, 1] is false: 1 appears twice, so its square (1) must appear
twice, but it appears once. The COUNTS must match, not just the existence.

A trap in the course's version: it counted the ORIGINAL values in both arrays
and compared counts key by key. That gives wrong answers for negative numbers,
because -2 and 2 have the same square:
  same([-2, 2], [4, 4])        should be true  (the course version says false)
  same([3, -2, -3], [10, 4, 9]) should be false (the course version says true)
Counting the squares of the first array fixes both, and needs only one counter.
Always test with negative numbers and zero when squares are involved.
*/

// ============================================================
// PART B: PROBLEM SOLVING APPROACH (course section 3)
// ============================================================

// ------------------------------------------------------------
// 6. firstUniqueChar
// Five steps:
//   1. Understand: input a string, output the first character with count 1,
//      or null. Case-sensitive. Empty string returns null.
//   2. Examples: "swiss" -> "w", "aabb" -> null, "leetcode" -> "l", "z1" -> "z"
//   3. Plan:
//        a. count every character in an object
//        b. loop over the STRING again, in order
//        c. return the first character whose count is 1
//        d. otherwise return null
//   4. Solve (below)
//   5. Look back: two passes are needed, because a character is only known to be
//      unique after the whole string has been seen.
// Time: O(n)   Space: O(k), k = distinct characters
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
console.log(firstUniqueChar("z1")); // expected: "z"

/*
NOTE (firstUniqueChar)
The second loop runs over the STRING, not over the object. Objects do not keep
keys in the order you added them (integer-like keys such as "1" come first), so
for "z1" a loop over the object would return "1" instead of "z".
*/

// ------------------------------------------------------------
// 7. charCount
// Pattern: frequency counter
// Plan:
//   1. make an object for the counts
//   2. for each character, add 1 to its count (start from 0 if new)
//   3. return the object
// Time: O(n)   Space: O(k), k = distinct characters
// ------------------------------------------------------------
function charCount(str) {
  const counts = {};
  for (const ch of str) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  return counts;
}

console.log(charCount("hello")); // expected: { h: 1, e: 1, l: 2, o: 1 }
console.log(charCount("")); // expected: {}
console.log(charCount("aaaa")); // expected: { a: 4 }

/*
NOTE (charCount)
`(counts[ch] || 0) + 1` means: use the current count, or 0 if the character has
not been seen, then add 1. This is the building block of every frequency counter.
Questions for the "look back" step: should "A" and "a" count as the same? Should
spaces count? Here: no and yes. State the rule you chose.
*/

// ------------------------------------------------------------
// 8. addTwo
// Understand: two numbers in, one number out.
// Decision: convert with Number(), so "2" and "3" give 5.
//           "hello" gives NaN, and I accept that for now.
// Time: O(1)   Space: O(1)
// ------------------------------------------------------------
function addTwo(a, b) {
  return Number(a) + Number(b);
}

console.log(addTwo(2, 3)); // expected: 5
console.log(addTwo(-1, 1)); // expected: 0
console.log(addTwo("2", "3")); // expected: 5
console.log(addTwo("hello", 5)); // expected: NaN

/*
NOTE (addTwo)
Without Number(), "2" + "3" gives "23", because + joins strings.
Two things to know about the decision: Number("") and Number(null) are both 0, so
addTwo("", 5) returns 5 and hides a bad input; and "hello" gives NaN, which can
spread through later code unnoticed. The stricter choice is to throw an error for
anything that is not a number. Either is fine if you state it.
*/

// ============================================================
// PART C: ARRAYS AND OBJECTS (course section 2)
// ============================================================

// ------------------------------------------------------------
// 9. reverseCopy (two ways)
// Return a new array with the items in reverse order.
// ------------------------------------------------------------

// Way A (unshift): Time O(n²), Space O(n)
function reverseCopyUnshift(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.unshift(arr[i]);
  }
  return result;
}

// Way B (push, walking backwards): Time O(n), Space O(n)
function reverseCopy(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

console.log(reverseCopy([1, 2, 3])); // expected: [3, 2, 1]
console.log(reverseCopy([])); // expected: []
console.log(reverseCopy([5])); // expected: [5]
console.log(reverseCopyUnshift([1, 2, 3])); // expected: [3, 2, 1]

/*
NOTE (reverseCopy)
unshift adds at the START, so every item already in the array must be re-indexed
one place up: O(n) work for one unshift. The loop does that n times: O(n²).
push adds at the END and nothing else moves (O(1)), so n pushes are O(n).
Both build a new array, so both use O(n) space.
*/

// ============================================================
// PART D: BIG O (course section 1), newest first
// ============================================================

// ------------------------------------------------------------
// 10. productExceptSelf (two ways, no division)
// Pattern: prefix and suffix passes
// Plan (improved):
//   1. pass left to right: result[i] = product of everything LEFT of i
//   2. pass right to left: multiply result[i] by the product RIGHT of i
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1) extra (the result is the output)
function productExceptSelfBruteForce(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    for (let j = 0; j < nums.length; j++) {
      if (j !== i) product *= nums[j];
    }
    result.push(product);
  }
  return result;
}

// Improved: Time O(n), Space O(1) extra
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
console.log(productExceptSelf([1, 0, 3])); // expected: [0, 3, 0]
console.log(productExceptSelf([3])); // expected: [1]
console.log(productExceptSelf([0, 0])); // expected: [0, 0]
console.log(productExceptSelfBruteForce([1, 2, 3, 4])); // expected: [24, 12, 8, 6]

/*
NOTE (productExceptSelf)
For [1, 2, 3, 4]:
  index:            0   1   2   3
  product of left:  1   1   2   6
  product of right: 24  12  4   1
  multiply:         24  12  8   6   <- answer
Pass 1 leaves each slot holding "everything to my left". Pass 2 walks backwards
keeping a running "everything to my right" and multiplies it in. left and right
start at 1 because 1 is the neutral value for multiplication.
The brute force skips the POSITION (j !== i), not the value, so duplicates are fine.
Space: the result array is the OUTPUT, so by convention it is not counted.
Why not divide the total by nums[i]? It is forbidden, and it breaks on zeros.
*/

// ------------------------------------------------------------
// 11. twoSum (two ways)
// Pattern: frequency counter, storing each value's index
// Plan (improved):
//   1. object mapping value -> index
//   2. for each number, needed = target - number
//   3. if needed is in the object, return [its index, current index]
//   4. otherwise store the current number with its index
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return null;
}

// Improved: Time O(n), Space O(n)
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
console.log(twoSum([1, 4, 7, 3, 9, 10, 3], 6)); // expected: [3, 6]
console.log(twoSumBruteForce([2, 7, 11, 15], 9)); // expected: [0, 1]

/*
NOTE (twoSum)
`needed in seen`, not `if (seen[needed])`: an index can be 0, and 0 is falsy, so
the second form would miss a match at index 0.
Check BEFORE storing, so a number cannot pair with itself. [3, 3] with target 6
works: the first 3 is stored, and the second finds it.
The brute force starts j at i + 1: never the same element twice, and no pair
checked in both orders.
*/

// ------------------------------------------------------------
// 12. containsDuplicate (two ways)
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function containsDuplicateBruteForce(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}

// Improved (frequency counter): Time O(n), Space O(n)
function containsDuplicate(nums) {
  const seen = {};
  for (const num of nums) {
    if (seen[num]) return true;
    seen[num] = true;
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // expected: false
console.log(containsDuplicate([7])); // expected: false
console.log(containsDuplicate([5, 3])); // expected: false
console.log(containsDuplicate([])); // expected: false
console.log(containsDuplicateBruteForce([1, 2, 3, 1])); // expected: true
console.log(containsDuplicateBruteForce([5, 3])); // expected: false

/*
NOTE (containsDuplicate)
The improved version asks "have I met this?" in O(1), so one pass is O(n). The
object can grow to hold every number, so the SPACE is O(n), not O(1). That is the
trade for the speed-up: brute force is O(n²) time and O(1) space, improved is O(n)
time and O(n) space.
The brute force starts j at i + 1 so an element is never compared with itself.
[5, 3] is the test that catches the j = 0 or j = 1 bug.
*/

// ============================================================
// PART E: PATTERN SPOTTING
// ============================================================
// 1. Longest stretch of a list with no repeated value.
//    Sliding window with a "last seen" record. O(n).
//
// 2. Palindrome without making a copy.
//    Multiple pointers, one at each end, moving inward. O(n).
//
// 3. Best total of 7 consecutive days of sales.
//    Fixed-size sliding window. O(n).
//
// 4. Find a value in a sorted list of 50 million items.
//    Divide and conquer (binary search). O(log n), about 26 steps.
//
// 5. Which words appear more than once in a book.
//    Frequency counter (an object of word -> count). O(n).
//
// 6. A pair that adds to a target in a sorted list.
//    Multiple pointers, one at each end. O(n).

// ============================================================
// PART F: FIVE QUESTIONS
// ============================================================
// 1. What does Big O measure, and why not performance.now()?
//    How the TIME or MEMORY of an algorithm GROWS as the input grows (usually the
//    worst case). performance.now() depends on the machine, the load and the
//    browser, so it cannot compare algorithms fairly. Big O describes the shape
//    of growth, independent of hardware.
//
// 2. What is O(log n)? What happens when the input doubles?
//    Each step removes a fixed fraction of the work (usually half). Doubling the
//    input adds only ONE more step: 1,000,000 items take about 20 steps, and
//    2,000,000 take about 21. Binary search is the example.
//
// 3. Why is shift O(n) but push O(1)? And a loop of n unshift calls?
//    shift and unshift change the START, so every other item must be re-indexed:
//    O(n). push and pop change the END and nothing else moves: O(1).
//    A loop that calls unshift n times is O(n) work, n times = O(n²).
//
// 4. Object costs?
//    Insert, remove and access by KEY are all O(1). Searching for a VALUE (when
//    you do not know the key) is O(n), because you check every entry.
//
// 5. Why is the improved containsDuplicate faster, and what does it cost?
//    A lookup in an object is O(1), so one pass is O(n) instead of comparing
//    every pair (O(n²)). The cost is MEMORY: the object can grow to hold every
//    value, so space goes from O(1) to O(n). Time-space trade-off.
