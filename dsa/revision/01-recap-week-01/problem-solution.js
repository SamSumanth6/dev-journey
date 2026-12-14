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
// Pattern: nested loops (naive), then frequency counter
// Plan (improved):
//   1. make an empty object of values seen so far
//   2. for each number: if it is already there, return true
//   3. otherwise add it
//   4. return false at the end
// ------------------------------------------------------------

// Naive: Time O(n²), Space O(1)
function containsDuplicateNaive(nums) {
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
console.log(containsDuplicateNaive([1, 2, 3, 1])); // expected: true
console.log(containsDuplicateNaive([5, 3])); // expected: false

/*
EXPLANATION (containsDuplicate)
Both versions are correct.
What to fix in your comments: the improved version's SPACE is O(n), not O(1).
The `seen` object can grow to hold every number, so memory grows with the
input. Whenever you build an object or array whose size depends on the
input, space is at least O(n). That is the trade for the speed-up:
  naive:    O(n²) time, O(1) space
  improved: O(n) time,  O(n) space
The naive version was spelled "Navive"; it's "Naive". Spelling matters in a
file you'll search later.
*/

// ------------------------------------------------------------
// 2. twoSum
// Return the indices of the two numbers that add up to target.
//
// Pattern: nested loops (naive), then frequency counter storing the index
// Plan (improved):
//   1. object mapping value -> index
//   2. for each number, needed = target - number
//   3. if needed is already in the object, return [its index, current index]
//   4. otherwise store the current number with its index
// ------------------------------------------------------------

// Naive: Time O(n²), Space O(1)
function twoSumNaive(nums, target) {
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
console.log(twoSumNaive([2, 7, 11, 15], 9)); // expected: [0, 1]

/*
EXPLANATION (twoSum)
Both versions are correct, and your extra test [1, 4, 7, 3, 9, 10, 3] is a
good one: it has a duplicate value (3 twice) at different positions.
Small changes: "Navie" is "Naive", and `result` is better named `needed`,
because it is the number you are looking for, not the answer.
`needed in seen` and not `if (seen[needed])`: an index can be 0, and 0 is
falsy, so the second form would miss a match at index 0.
We check BEFORE storing so a number cannot pair with itself.
*/

// ------------------------------------------------------------
// 3. productExceptSelf
// result[i] = product of everything except nums[i]. No division.
//
// Pattern: nested loops (naive), then prefix and suffix passes
// Plan (improved):
//   1. pass left to right: result[i] = product of everything LEFT of i
//   2. pass right to left: multiply result[i] by the product RIGHT of i
// ------------------------------------------------------------

// Naive: Time O(n²), Space O(1) extra (result is the output)
function productExceptSelfNaive(nums) {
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
console.log(productExceptSelfNaive([1, 2, 3, 4])); // expected: [24, 12, 8, 6]

/*
EXPLANATION (productExceptSelf)
Naive: your logic is right. The space is O(1) EXTRA, not O(n): by convention
the returned array is the output and isn't counted. If you do count it, say
"O(n) including the output".
Improved: for [1, 2, 3, 4]:
  index:            0   1   2   3
  product of left:  1   1   2   6
  product of right: 24  12  4   1
  multiply:         24  12  8   6   <- answer
Pass 1 leaves each slot holding "everything to my left". Pass 2 walks
backwards keeping a running "everything to my right" and multiplies it in.
left and right start at 1 because 1 is the neutral value for multiplication.
Your improved version had no complexity comment: it is Time O(n) (two
separate loops add), Space O(1) extra.
NOTE: this block is formatted exactly like the solution I gave you earlier
(2-space indent, `const`, same names), unlike the rest of your file. Rewrite
it once from memory, in your own words, on Sunday's revision.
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
Both of your versions were correct, but the file had three problems:
 1. Two functions were both named reverseCopy. The second silently replaced
    the first, so the unshift version was never tested. Give each its own name.
 2. The lines `time - O(n**2)` and `space - O(n)` had no `//` in front, so
    JavaScript tried to run them as code and crashed with
    "ReferenceError: time is not defined". Everything after that line
    (Part 2's tests and all of Part 3) never ran. Same for `Time - O(1)` and
    `Space - O(1)` in Part 3. Rule: every comment starts with //.
 3. Why they differ: unshift adds at the START, so every item already in the
    array must move up one place (re-indexing, O(n)). Doing that n times is
    O(n²). push adds at the END and nothing else moves (O(1)), so n pushes
    are O(n). Both use O(n) space for the new array.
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
Your function is correct, and using Number() was a real decision: without it,
"2" + "3" gives "23" because + joins strings.
Two things to know about that decision:
 - Number("") and Number(null) are both 0, so addTwo("", 5) returns 5 and
   hides a bad input.
 - "hello" gives NaN, a number that means "not a number", which can spread
   through later code unnoticed.
It's fine as long as you state the choice. In an interview, say: "I convert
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
Correct. `(freq[ch] || 0) + 1` means: use the current count, or 0 if the
character hasn't been seen yet, then add 1.
It was missing its complexity comment. Open questions for the "look back"
step: should "A" and "a" count as the same character? Should spaces count?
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
Correct, and this time the second loop runs over the string, not the object.
That is the fix from the last revision: objects don't keep keys in the order
you added them (integer-like keys come first), so for "z1" an object loop
would return "1". Your "z1" test is exactly the right one to keep.
Two loops one after the other add up: n + n = O(n).
*/
