// ============================================================
// WEEK 01 RECAP: problem solutions
// Run with: node dsa/revision/01-recap-week-01/problem-solution.js
//
// Layout of every problem: Pattern, Plan, Time and Space, code,
// tests, then the EXPLANATION after the code.
// ============================================================

// ============================================================
// PART 1: BIG O (brute force, then improve)
// ============================================================

// ------------------------------------------------------------
// 1. containsDuplicate
// Return true if any value appears at least twice.
//
// Pattern: nested loops (brute force), then frequency counter
// Plan (improved):
//   1. make an empty object of values seen so far
//   2. for each number: if it is already there, return true
//   3. otherwise add it
//   4. return false at the end
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function containsDuplicateBruteForce(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[j] === nums[i]) {
        return true;
      }
    }
  }
  return false;
}

// Improved: Time O(n), Space O(n)
function containsDuplicate(nums) {
  const seen = {};
  for (const num of nums) {
    if (seen[num]) {
      return true;
    }
    seen[num] = true;
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected: true
console.log(containsDuplicate([1, 2, 3, 4])); // expected: false
console.log(containsDuplicate([7])); // expected: false
console.log(containsDuplicate([5, 3])); // expected: false
console.log(containsDuplicateBruteForce([1, 2, 3, 1])); // expected: true
console.log(containsDuplicateBruteForce([5, 3])); // expected: false

/*
EXPLANATION (containsDuplicate)
Brute force: compare every pair. The inner loop starts at i + 1 so an element
is never compared with itself and each pair is checked once. O(n²) time, and
no extra memory, so O(1) space.

Improved: the `seen` object answers "have I met this?" in O(1), so one pass is
O(n). The object can grow to hold every number, so the SPACE is O(n), not O(1).
Whenever you build an object or array whose size depends on the input, space
is at least O(n). That is the trade for the speed-up:
  brute force: O(n²) time, O(1) space
  improved:    O(n) time,  O(n) space
*/

// ------------------------------------------------------------
// 2. twoSum
// Return the indices of the two numbers that add up to target.
//
// Pattern: nested loops (brute force), then frequency counter storing the index
// Plan (improved):
//   1. object mapping value -> index
//   2. for each number, needed = target - number
//   3. if needed is already in the object, return [its index, current index]
//   4. otherwise store the current number with its index
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (target === nums[i] + nums[j]) {
        return [i, j];
      }
    }
  }
  return null;
}

// Improved: Time O(n), Space O(n)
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
console.log(twoSum([1, 4, 7, 3, 9, 10, 3], 6)); // expected: [3, 6]
console.log(twoSumBruteForce([2, 7, 11, 15], 9)); // expected: [0, 1]

/*
EXPLANATION (twoSum)
Brute force: try every pair. j starts at i + 1, so the same element is never
used twice and no pair is checked in both orders.

Improved: for each number the partner it needs is target - number. If that
partner went past earlier, we are done. The object answers "did I see it, and
where?" in O(1), so no second loop is needed.

Details that matter:
 - `needed in seen`, not `if (seen[needed])`: an index can be 0, and 0 is
   falsy, so the second form would miss a match at index 0.
 - Check BEFORE storing, so a number cannot pair with itself.
 - [3, 3] with target 6 works: the first 3 is stored, the second 3 finds it.
 - [1, 4, 7, 3, 9, 10, 3] is a good extra test: a duplicate value (3) at
   different positions.
*/

// ------------------------------------------------------------
// 3. productExceptSelf
// result[i] = product of everything except nums[i]. No division.
//
// Pattern: nested loops (brute force), then prefix and suffix passes
// Plan (improved):
//   1. pass left to right: result[i] = product of everything LEFT of i
//   2. pass right to left: multiply result[i] by the product RIGHT of i
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1) extra (result is the output)
function productExceptSelfBruteForce(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    for (let j = 0; j < nums.length; j++) {
      if (i !== j) {
        product *= nums[j];
      }
    }
    result.push(product);
  }
  return result;
}

// Improved: Time O(n), Space O(1) extra (result is the output)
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
console.log(productExceptSelf([0, 0])); // expected: [0, 0]
console.log(productExceptSelfBruteForce([1, 2, 3, 4])); // expected: [24, 12, 8, 6]

/*
EXPLANATION (productExceptSelf)
Brute force: for each index, multiply everything else. `i !== j` skips the
POSITION, not the value, so duplicates are fine.

Improved, for [1, 2, 3, 4]:
  index:            0   1   2   3
  product of left:  1   1   2   6
  product of right: 24  12  4   1
  multiply:         24  12  8   6   <- answer
Pass 1 leaves each slot holding "everything to my left". Pass 2 walks
backwards keeping a running "everything to my right" and multiplies it in.
Two separate loops add up, so O(n) time.
left and right start at 1 because 1 is the neutral value for multiplication.

Space: the result array is the OUTPUT, so by convention it is not counted and
the extra space is O(1). If you do count it, say "O(n) including the output".
*/

// ============================================================
// PART 2: ARRAYS AND OBJECTS
// ============================================================

// ------------------------------------------------------------
// 4. reverseCopy
// Return a new array with the items in reverse order.
//
// Pattern: building a result in a loop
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
console.log(reverseCopyUnshift([])); // expected: []

/*
EXPLANATION (reverseCopy)
Why A is O(n²) and B is O(n): unshift adds at the START, so every item already
in the array must move up one place (re-indexing, O(n)). Doing that n times is
O(n²). push adds at the END and nothing else moves (O(1)), so n pushes are
O(n). Both build a new array, so both use O(n) space.

Two rules this problem teaches about the file itself:
 1. Give every function its own name. Two functions with the same name
    silently replace each other, so only the second one would ever run.
 2. Every comment starts with //. A bare line like `time - O(n**2)` is run as
    code and crashes with "ReferenceError: time is not defined", and nothing
    after it executes.
*/

// ============================================================
// PART 3: PROBLEM SOLVING APPROACH
// ============================================================

// ------------------------------------------------------------
// 5. addTwo
// Return the sum of two numbers.
//
// Understand: inputs are two numbers; output is one number.
// Time: O(1)   Space: O(1)
// ------------------------------------------------------------
function addTwo(a, b) {
  return Number(a) + Number(b);
}

console.log(addTwo(2, 3)); // expected: 5
console.log(addTwo(-1, 1)); // expected: 0
console.log(addTwo("2", "3")); // expected: 5
console.log(addTwo("10", 5)); // expected: 15
console.log(addTwo(0, 0)); // expected: 0
console.log(addTwo("hello", 5)); // expected: NaN

/*
EXPLANATION (addTwo)
Using Number() is a decision: without it, "2" + "3" gives "23" because + joins
strings.
Two things to know about that decision:
 - Number("") and Number(null) are both 0, so addTwo("", 5) returns 5 and
   hides a bad input.
 - "hello" gives NaN, a number that means "not a number", which can spread
   through later code unnoticed.
It's fine as long as the choice is stated. In an interview, say: "I convert
with Number(). If I wanted strictness I'd throw an error for invalid input."
*/

// ------------------------------------------------------------
// 6. charCount
// Return an object with the count of each character in a string.
//
// Pattern: frequency counter
// Plan:
//   1. make an object for the counts
//   2. for each character, add 1 to its count (start from 0 if new)
//   3. return the object
// Time: O(n)   Space: O(k), k = distinct characters
// ------------------------------------------------------------
function charCount(str) {
  const freq = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }
  return freq;
}

console.log(charCount("hello")); // expected: { h: 1, e: 1, l: 2, o: 1 }
console.log(charCount("")); // expected: {}
console.log(charCount("aaaa")); // expected: { a: 4 }

/*
EXPLANATION (charCount)
`(freq[ch] || 0) + 1` means: use the current count, or 0 if the character
hasn't been seen yet, then add 1.
Questions for the "look back" step: should "A" and "a" count as the same
character? Should spaces count? Here: no and yes. State the rule you chose.
*/

// ------------------------------------------------------------
// 7. firstUniqueChar
// Return the first character that appears only once, or null.
//
// Understand: case-sensitive; an empty string returns null.
// Examples: "swiss" -> "w", "aabb" -> null, "leetcode" -> "l", "z1" -> "z"
// Plan:
//   1. count every character in an object
//   2. loop over the STRING again, in order
//   3. return the first character whose count is 1
//   4. otherwise return null
// Time: O(n)   Space: O(k), k = distinct characters (O(n) is also true)
// ------------------------------------------------------------
function firstUniqueChar(str) {
  const seen = {};
  for (const ch of str) {
    seen[ch] = (seen[ch] || 0) + 1;
  }

  for (const ch of str) {
    if (seen[ch] === 1) {
      return ch;
    }
  }
  return null;
}

console.log(firstUniqueChar("swiss")); // expected: "w"
console.log(firstUniqueChar("aabb")); // expected: null
console.log(firstUniqueChar("leetcode")); // expected: "l"
console.log(firstUniqueChar("")); // expected: null
console.log(firstUniqueChar("z1")); // expected: "z"

/*
EXPLANATION (firstUniqueChar)
The second loop runs over the STRING, not over the object. Objects don't keep
keys in the order you added them (integer-like keys come first), so for "z1" a
loop over the object would return "1" instead of "z". The "z1" test is the one
that catches this.
Two loops one after the other add up: n + n = O(n).
*/

// ============================================================
// PART 4: PROBLEM SOLVING PATTERNS
// ============================================================

// ------------------------------------------------------------
// FREQUENCY COUNTER
// ------------------------------------------------------------

// ------------------------------------------------------------
// 8. same
// Return true if every value in arr1 has its SQUARE in arr2,
// with the same frequency.
//
// Pattern: frequency counter
// Plan (improved):
//   1. if the lengths differ, return false
//   2. count the values of each array in its own object
//   3. for every key in the first object, its square must be in the second
//      object with the same count
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1) extra
function sameBruteForce(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    const correctIndex = arr2.indexOf(arr1[i] ** 2);
    if (correctIndex === -1) {
      return false;
    }
    arr2.splice(correctIndex, 1);
  }
  return true;
}

// Improved: Time O(n), Space O(n)
function same(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  const frequencyCounter1 = {};
  const frequencyCounter2 = {};
  for (const val of arr1) {
    frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1;
  }
  for (const val of arr2) {
    frequencyCounter2[val] = (frequencyCounter2[val] || 0) + 1;
  }
  for (const key in frequencyCounter1) {
    if (!(key ** 2 in frequencyCounter2)) {
      return false;
    }
    if (frequencyCounter2[key ** 2] !== frequencyCounter1[key]) {
      return false;
    }
  }
  return true;
}

console.log(same([1, 2, 3], [4, 1, 9])); // expected: true
console.log(same([1, 2, 3], [1, 9])); // expected: false
console.log(same([1, 2, 1], [4, 4, 1])); // expected: false
console.log(sameBruteForce([1, 2, 3], [4, 1, 9])); // expected: true
console.log(sameBruteForce([1, 2, 1], [4, 4, 1])); // expected: false

/*
EXPLANATION (same)
Brute force: the loop runs n times, and indexOf and splice each cost up to n
inside it, so O(n²). It also changes arr2 as a side effect (splice removes
items), so the caller's array is damaged.
Improved: three separate loops add up to O(n), at the cost of O(n) memory for
the two objects.
[1, 2, 1] vs [4, 4, 1] is false: 1 appears twice, so its square (1) must appear
twice in the second array, but it appears once. Checking that the squares
exist is not enough: the COUNTS must match.
`for (const key in ...)` gives string keys. `key ** 2` converts them to numbers.
*/

// ------------------------------------------------------------
// 9. validAnagram
// Return true if the second string is an anagram of the first.
//
// Pattern: frequency counter
// Plan:
//   1. if the lengths differ, return false
//   2. count the letters of the first string
//   3. walk the second string: if a letter is missing or used up, return false
//   4. otherwise subtract 1 and continue; return true at the end
// Time: O(n)   Space: O(k), k = distinct characters
// ------------------------------------------------------------
function validAnagram(a, b) {
  if (a.length !== b.length) return false;
  const counts = {};
  for (const ch of a) counts[ch] = (counts[ch] || 0) + 1;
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
EXPLANATION (validAnagram)
The length check is a cheap early exit and keeps the second loop safe.
`!counts[ch]` catches two cases at once: the letter was never in the first
string (undefined), or its count has been used up (0).
"aaz" vs "zza" is false: the first has two a's, the second has one.
Empty strings pass, because there is nothing to compare.
Two separate loops add: n + n = O(n).
*/

// ------------------------------------------------------------
// 10. sameFrequency
// Given two positive INTEGERS, return true if they have the same digits with
// the same frequency.
//
// Pattern: frequency counter
// Plan:
//   1. turn both numbers into strings
//   2. if the lengths differ, return false
//   3. count the digits of the first, subtract for the second
// Time: O(n), n = number of digits   Space: O(1), at most 10 distinct digits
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
EXPLANATION (sameFrequency)
The inputs are NUMBERS, so convert with String() first. A number has no
.length and cannot be looped over: 182.length is undefined, and
`for (const d of 182)` throws "is not iterable". Always test with the exact
input type the problem states.
This is validAnagram with digits instead of letters.
*/

// ------------------------------------------------------------
// 11. areThereDuplicates
// Accept a variable number of arguments and return true if any value
// appears twice. `...args` collects all the arguments into an array.
// ------------------------------------------------------------

// Way 1, frequency counter: Time O(n), Space O(n)
function areThereDuplicates(...args) {
  const seen = {};
  for (const val of args) {
    if (seen[val]) return true;
    seen[val] = true;
  }
  return false;
}

// Way 2, multiple pointers (sort first): Time O(n log n), Space O(1) extra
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
console.log(areThereDuplicatesPointers(1, 2, 3)); // expected: false
console.log(areThereDuplicatesPointers("a", "b", "c", "a")); // expected: true

/*
EXPLANATION (areThereDuplicates)
Way 1 is faster (O(n)) but uses more memory. Way 2 uses almost no extra memory
but is slower, because sorting costs O(n log n). That is the time-space
trade-off: pick by what matters more. Way 2 is the answer to "memory is very
limited".
The default sort() compares values as strings. That is fine for finding
duplicates (equal values still end up next to each other), but it would not
sort numbers numerically.
*/

// ------------------------------------------------------------
// MULTIPLE POINTERS
// ------------------------------------------------------------

// ------------------------------------------------------------
// 12. sumZero
// Given a SORTED array, return the first pair that sums to 0, or undefined.
//
// Pattern: multiple pointers (one at each end, move inward)
// Plan (improved):
//   1. left = 0, right = last index
//   2. sum = arr[left] + arr[right]
//   3. sum is 0: return the pair. sum > 0: right--. sum < 0: left++
// ------------------------------------------------------------

// Brute force: Time O(n²), Space O(1)
function sumZeroBruteForce(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === 0) {
        return [arr[i], arr[j]];
      }
    }
  }
}

// Improved: Time O(n), Space O(1)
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
EXPLANATION (sumZero)
Sorted order tells you which pointer to move. A positive sum means the right
value is too large, so right--. A negative sum means the left value is too
small, so left++.
Each pointer moves one way, so there are at most n steps in total.
left < right stops a value from pairing with itself.
*/

// ------------------------------------------------------------
// 13. countUniqueValues
// Given a SORTED array (may contain negatives), count the unique values.
//
// Pattern: multiple pointers (i trails, j scouts ahead)
// Plan:
//   1. empty array: return 0
//   2. i = 0, j scans from 1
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
EXPLANATION (countUniqueValues)
i marks the last unique value, and j scouts ahead. When j finds a different
value, i moves up and takes it. The answer is i + 1 because i is an index, not
a count. Handle the empty array first, or i + 1 would wrongly return 1.
This changes the input array. To avoid that, start a counter at 1 and add 1
whenever arr[j] !== arr[j - 1].
*/

// ------------------------------------------------------------
// 14. isSubsequence
// Return true if the characters of str1 appear in str2 in the same order,
// not necessarily next to each other.
//
// Pattern: multiple pointers
// Plan:
//   1. i points into str1 (the letter we are waiting for), j scans str2
//   2. when str2[j] matches str1[i], move i forward
//   3. always move j forward
//   4. at the end, str1 was found if i reached the end of str1
// Time: O(n + m)   Space: O(1)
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
EXPLANATION (isSubsequence)
Think of i as "the next letter I am waiting to see" and j as a scan through
str2. Each time str2 delivers that letter, we start waiting for the next one.
We only move forward, so order is kept. The empty string is true, because i
already equals str1.length before the loop starts.
*/

// ------------------------------------------------------------
// 15. averagePair
// Given a SORTED array and a target average, return true if any pair
// averages to it.
//
// Pattern: multiple pointers
// Plan: same as sumZero, but compare the average with the target
//   too small: left++    too big: right--
// Time: O(n)   Space: O(1)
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
EXPLANATION (averagePair)
Because the array is sorted, an average that is too small means the left value
is too small, so left++. Too big means the right value is too big, so right--.
Empty array: right is -1, so left < right is false at once, and we return false.
*/

// ------------------------------------------------------------
// SLIDING WINDOW
// ------------------------------------------------------------

// ------------------------------------------------------------
// 16. maxSubarraySum
// Return the maximum sum of num consecutive elements, or null if the array is
// shorter than num.
//
// Pattern: sliding window
// Plan (improved):
//   1. if the array is shorter than num, return null
//   2. sum the first window
//   3. slide: add the new item, drop the item that left, keep the best sum
// ------------------------------------------------------------

// Brute force: Time O(n × num), Space O(1)
function maxSubarraySumBruteForce(arr, num) {
  if (num > arr.length) {
    return null;
  }
  let max = -Infinity;
  for (let i = 0; i < arr.length - num + 1; i++) {
    let temp = 0;
    for (let j = 0; j < num; j++) {
      temp += arr[i + j];
    }
    if (temp > max) {
      max = temp;
    }
  }
  return max;
}

// Improved: Time O(n), Space O(1)
function maxSubarraySum(arr, num) {
  let maxSum = 0;
  let tempSum = 0;
  if (arr.length < num) return null;
  for (let i = 0; i < num; i++) {
    maxSum += arr[i];
  }
  tempSum = maxSum;
  for (let i = num; i < arr.length; i++) {
    tempSum = tempSum - arr[i - num] + arr[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  return maxSum;
}

console.log(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 2)); // expected: 10
console.log(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 4)); // expected: 17
console.log(maxSubarraySum([4, 2, 1, 6], 1)); // expected: 6
console.log(maxSubarraySum([4, 2, 1, 6, 2], 4)); // expected: 13
console.log(maxSubarraySum([], 4)); // expected: null
console.log(maxSubarraySum([-3, 4, 0, -2, 6, -1], 2)); // expected: 5
console.log(maxSubarraySumBruteForce([1, 2, 5, 2, 8, 1, 5], 4)); // expected: 17

/*
EXPLANATION (maxSubarraySum)
The brute force costs O(n × num): each of about n windows is summed from
scratch. It only becomes n² when num is about n.
Sliding window: sum the first window once, then for each step add the new item
and drop the one that left. One addition and one subtraction per step: O(n).
The second loop starts at num because indexes 0 to num - 1 already formed the
first window.
maxSum starts at 0 but is immediately replaced by the first window's sum, so
negative arrays still work. Starting a running maximum at 0 and never
replacing it would be wrong (see the next problem).
*/

// ------------------------------------------------------------
// 17. Find the bug: maxSum
// Return the maximum sum of k consecutive items.
//
// THE BUGGY VERSION:
//   let max = 0;
//   ... the first window's sum was never compared with max
// maxSum([-5, -2, -8, -1], 2) returned 0, but the answer is -7.
// maxSum([1, 2, 3], 3) returned 0, but the answer is 6.
// Time: O(n)   Space: O(1)
// ------------------------------------------------------------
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
EXPLANATION (maxSum)
Two problems in the buggy version, both from `max = 0`:
 1. If every window sum is negative, 0 beats all of them, so the answer is
    wrong. 0 is not a real window sum.
 2. The first window was computed but never compared with max, so when the
    first window IS the best (like [1, 2, 3] with k = 3), it was lost.
Fix: after building the first window, set max = sum.
Rule: never start a running max at 0 unless 0 is a valid answer.
*/

// ------------------------------------------------------------
// 18. minSubArrayLen
// Given an array of POSITIVE integers and a target, return the length of the
// smallest contiguous subarray whose sum is >= target, or 0 if none exists.
//
// Pattern: sliding window that grows and shrinks
// Plan:
//   1. right expands the window by adding nums[right]
//   2. while the sum is big enough: record the length, shrink from the left
//   3. return the smallest length (0 if it never happened)
// Time: O(n)   Space: O(1)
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
EXPLANATION (minSubArrayLen)
The window is nums[left..right]. Grow it by moving right until the sum is large
enough. Then shrink it from the left for as long as it stays large enough,
recording the smallest length each time.
It looks like a loop inside a loop, but left only moves forward, so it moves at
most n times in total. Together that is O(n), not O(n²).
It only works because the numbers are POSITIVE: removing an item always lowers
the sum, adding one always raises it. With negatives, that breaks.
*/

// ------------------------------------------------------------
// DIVIDE AND CONQUER
// ------------------------------------------------------------

// ------------------------------------------------------------
// 19. search
// Given a SORTED array and a value, return its index, or -1.
//
// Pattern: divide and conquer (binary search)
// Plan (improved):
//   1. min = 0, max = last index
//   2. look at the middle item
//   3. too small: search the right half. too big: search the left half
//   4. equal: return the index. If the range is empty, return -1
// ------------------------------------------------------------

// Linear search: Time O(n), Space O(1)
function searchLinear(arr, val) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) {
      return i;
    }
  }
  return -1;
}

// Binary search: Time O(log n), Space O(1)
function search(array, val) {
  let min = 0;
  let max = array.length - 1;
  while (min <= max) {
    const middle = Math.floor((min + max) / 2);
    if (array[middle] < val) {
      min = middle + 1;
    } else if (array[middle] > val) {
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
console.log(searchLinear([1, 2, 3, 4, 5, 6], 4)); // expected: 3

/*
EXPLANATION (search)
Each step discards half of the remaining items, so 1,000,000 items take about
20 steps.
It needs SORTED data. Without order, discarding half is a guess.
The loop uses <=. With <, a range of one item would be skipped.
min = middle + 1 and max = middle - 1 skip the middle item, which was already
checked.
Note: a bare call like `search([1, 2, 3], 2)` computes the answer and throws
it away. Wrap it in console.log to see it.
*/

// ============================================================
// PART 5: PATTERN SPOTTING
// ============================================================
// 1. Check whether two strings are anagrams.
//    Frequency counter (count letters in an object). Time O(n).
//
// 2. Find a pair that sums to a target in a SORTED array.
//    Multiple pointers (one at each end, move inward). Time O(n).
//
// 3. Find the best sum of 5 consecutive items.
//    Sliding window, fixed size. Time O(n).
//
// 4. Find a value in a sorted array of 10 million numbers.
//    Divide and conquer (binary search). Time O(log n), about 24 steps.
//
// 5. Find whether a list has a repeated value, when memory is very limited.
//    Brute force (nested loops) is valid: Time O(n²), Space O(1).
//    Better: sort in place, then compare neighbours (multiple pointers):
//    Time O(n log n), Space O(1) extra.
//
// 6. Count how often each word appears in a list.
//    Frequency counter (an object of word -> count). Time O(n).
