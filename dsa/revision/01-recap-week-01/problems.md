# DSA Recap, Week 01: every problem so far

Statements only. Solutions are in your other files.
Write your attempts in `attempts.js`, in the same folder.
Run with: `node dsa/revision/01-recap-week-01/attempts.js`

## Rules

- No peeking at any solution file, the course or the handbook. No pasted answers from other tools.
- For each problem, write in this order: **pattern** and why (comment), **plan** (comments), **code**, **time and space** (comment), then **tests** including one edge case.
- Where it says "two ways", write the brute force first, then the improved one. Give them different names (`xNaive` and `x`), because two functions with the same name replace each other.
- Run the file after every problem.
- Stuck for 10 minutes? Write what you have, mark it `// STUCK`, and move on. Come back at the end.
- Tick a box only when the outputs match.

Suggested order: Parts 1 to 3 first (about 45 minutes), then Part 4 (about 60 minutes), then Part 5 if you have time.
★ marks the ones to do first if time is short.

---

## Part 1: Big O (brute force, then improve)

- [ ] **1. containsDuplicate** ★ (two ways)
  Return `true` if any value appears at least twice.
  ```
  [1, 2, 3, 1] → true     [1, 2, 3, 4] → false     [7] → false     [5, 3] → false
  ```
  Brute force: nested loops. Improved: frequency counter.

- [ ] **2. twoSum** ★ (two ways)
  Return the indices of the two numbers that add up to `target`. Exactly one answer exists, and you can't use the same element twice.
  ```
  ([2, 7, 11, 15], 9) → [0, 1]     ([3, 2, 4], 6) → [1, 2]     ([3, 3], 6) → [0, 1]
  ```

- [ ] **3. productExceptSelf** (two ways, no division)
  `result[i]` is the product of every element except `nums[i]`.
  ```
  [1, 2, 3, 4] → [24, 12, 8, 6]     [2, 2, 3] → [6, 6, 4]     [3] → [1]     [0, 0] → [0, 0]
  ```
  Brute force: O(n²). Improved: O(n) time with no extra space beyond the output.

---

## Part 2: Arrays and objects

- [ ] **4. reverseCopy** (two ways)
  Return a new array with the items in reverse order. Don't use the built-in `reverse()` for the first way.
  ```
  [1, 2, 3] → [3, 2, 1]     [] → []     [5] → [5]
  ```
  Way A: build it with `unshift`. Way B: build it with `push`. State the complexity of each and say why they differ.

---

## Part 3: Problem solving approach

- [ ] **5. addTwo**
  Return the sum of two numbers.
  ```
  (2, 3) → 5     (-1, 1) → 0
  ```
  Edge case to think about: what if someone passes `"2"` and `"3"`?

- [ ] **6. charCount** ★
  Return an object with the count of each character in a string.
  ```
  "hello" → { h: 1, e: 1, l: 2, o: 1 }     "" → {}     "aaaa" → { a: 4 }
  ```

- [ ] **7. firstUniqueChar** ★
  Return the first character that appears only once, or `null`.
  ```
  "swiss" → "w"     "aabb" → null     "leetcode" → "l"     "" → null     "z1" → "z"
  ```
  Write the five steps (understand, examples, plan, solve, look back) as comments before the code.

---

## Part 4: Problem solving patterns

### Frequency counter
- [ ] **8. same** (two ways)
  Return `true` if every value in `arr1` has its **square** in `arr2`, with the same frequency.
  ```
  ([1, 2, 3], [4, 1, 9]) → true     ([1, 2, 3], [1, 9]) → false     ([1, 2, 1], [4, 4, 1]) → false
  ```

- [ ] **9. validAnagram** ★
  Return `true` if the second string is an anagram of the first.
  ```
  ('', '') → true     ('aaz', 'zza') → false     ('anagram', 'nagaram') → true
  ('rat', 'car') → false     ('texttwisttime', 'timetwisttext') → true
  ```

- [ ] **10. sameFrequency** ★
  Given two positive **integers**, return `true` if they have the same digits with the same frequency.
  ```
  (182, 281) → true     (34, 14) → false     (3589578, 5879385) → true     (22, 222) → false
  ```
  Test with real numbers, not strings.

- [ ] **11. areThereDuplicates** (two ways)
  Accept a variable number of arguments (rest parameter `...args`) and return `true` if any value appears twice.
  ```
  (1, 2, 3) → false     (1, 2, 2) → true     ('a', 'b', 'c', 'a') → true
  ```
  Way 1: frequency counter. Way 2: multiple pointers (sort first). Which uses less space?

### Multiple pointers
- [ ] **12. sumZero** ★ (two ways)
  Given a **sorted** array, return the first pair that sums to 0, or `undefined`.
  ```
  [-3, -2, -1, 0, 1, 2, 3] → [-3, 3]     [-2, 0, 1, 3] → undefined     [1, 2, 3] → undefined
  ```

- [ ] **13. countUniqueValues**
  Given a **sorted** array (it may contain negatives), return the number of unique values.
  ```
  [1, 1, 1, 1, 1, 2] → 2     [1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13] → 7     [] → 0     [-2, -1, -1, 0, 1] → 4
  ```

- [ ] **14. isSubsequence**
  Return `true` if the characters of the first string appear in the second, in the same order, but not necessarily next to each other.
  ```
  ('hello', 'hello world') → true     ('sing', 'sting') → true     ('abc', 'abracadabra') → true
  ('abc', 'acb') → false     ('', 'abc') → true
  ```
  Target: O(n + m) time, O(1) space.

- [ ] **15. averagePair**
  Given a **sorted** array and a target average, return `true` if any pair has that average.
  ```
  ([1, 2, 3], 2.5) → true     ([1, 3, 3, 5, 6, 7, 10, 12, 19], 8) → true
  ([-1, 0, 3, 4, 5, 6], 4.1) → false     ([], 4) → false
  ```
  Target: O(n) time, O(1) space.

### Sliding window
- [ ] **16. maxSubarraySum** ★ (two ways)
  Return the maximum sum of `n` consecutive elements, or `null` if the array is shorter than `n`.
  ```
  ([1, 2, 5, 2, 8, 1, 5], 2) → 10     ([1, 2, 5, 2, 8, 1, 5], 4) → 17     ([4, 2, 1, 6], 1) → 6
  ([4, 2, 1, 6, 2], 4) → 13     ([], 4) → null     ([-3, 4, 0, -2, 6, -1], 2) → 5
  ```

- [ ] **17. Find the bug: maxSum**
  This should return the maximum sum of `k` consecutive items. Find what's wrong, fix it, and write one comment explaining why it fails.
  ```javascript
  function maxSum(arr, k) {
    let max = 0;
    let sum = 0;
    for (let i = 0; i < k; i++) sum += arr[i];
    for (let i = k; i < arr.length; i++) {
      sum += arr[i] - arr[i - k];
      max = Math.max(max, sum);
    }
    return max;
  }
  ```
  Tests that expose it: `([-5, -2, -8, -1], 2)` should be `-7`, and `([1, 2, 3], 3)` should be `6`.

- [ ] **18. minSubArrayLen** (hard)
  Given an array of **positive** integers and a target sum, return the length of the smallest contiguous subarray whose sum is at least the target. Return `0` if none exists.
  ```
  ([2, 3, 1, 2, 4, 3], 7) → 2     ([1, 4, 4], 6) → 2     ([1, 2, 3], 100) → 0
  ```

### Divide and conquer
- [ ] **19. search** ★ (two ways)
  Given a **sorted** array and a value, return its index, or `-1`.
  ```
  ([1, 2, 3, 4, 5, 6], 4) → 3     ([1, 2, 3, 4, 5, 6], 6) → 5     ([1, 2, 3, 4, 5, 6], 11) → -1
  ```
  Linear search first, then binary search.

---

## Part 5: Pattern spotting (one line each, no code)

For each one, name the pattern and the time complexity. Write the answers as comments at the bottom of `attempts.js`.

1. Check whether two strings are anagrams.
2. Find a pair that sums to a target in a **sorted** array.
3. Find the best sum of 5 consecutive items.
4. Find a value in a sorted array of 10 million numbers.
5. Find whether a list has a repeated value, when memory is very limited.
6. Count how often each word appears in a list.

---

## Scorecard (fill in at the end)

| Part | Attempted | Correct first time | Needed a hint |
|------|-----------|--------------------|---------------|
| 1. Big O | | | |
| 2. Arrays and objects | | | |
| 3. Problem solving approach | | | |
| 4. Patterns | | | |
| 5. Pattern spotting | | | |

Anything you marked `// STUCK` goes on the revisit list for next time.