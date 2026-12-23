# Full Recap, Day 1 of 2: Pattern Challenges (course section 6)

Newest first: divide and conquer, then sliding window, then multiple pointers, then frequency counter.
Statements only. Write your attempts in `day-01.js`, in the same folder.
Run with: `node dsa/revision/02-recap-full/day-01.js`

About 2 hours for all 13. The ★ problems are the minimum day (about 50 minutes).

## Rules

- No peeking at any solution file, the course or the handbook. No pasted answers from other tools.
- For each problem, write in this order: **pattern** and why, **plan** (comments), **code**, **time and space** (comment), then **tests**, including one edge case of your own.
- "Two ways" means `xBruteForce` first, then `x`. Every function gets its own name.
- Every comment starts with `//`. Run the file after each problem and read the **whole** output.
- Stuck for 10 minutes? Write what you have, mark it `// STUCK`, and move on.
- Tick a box only when the outputs match.

---

## Part A: Divide and conquer

- [ ] **1. findRotatedIndex** ★
  A sorted array was rotated. Return the index of a value, or `-1`. Time O(log n), space O(1).
  ```
  ([3, 4, 1, 2], 4) → 1
  ([6, 7, 8, 9, 1, 2, 3, 4], 8) → 2
  ([6, 7, 8, 9, 1, 2, 3, 4], 3) → 6
  ([37, 44, 66, 102, 10, 22], 14) → -1
  ([6, 7, 8, 9, 1, 2, 3, 4], 12) → -1
  ([11, 12, 13, 14, 15, 16, 3, 5, 7, 9], 16) → 5
  ```
  Also try: an array that isn't rotated, and a one-element array.

- [ ] **2. sortedFrequency**
  Given a sorted array and a number, count how many times it appears. Return `-1` if it never does. Time O(log n).
  ```
  ([1, 1, 2, 2, 2, 2, 3], 2) → 4     ([1, 1, 2, 2, 2, 2, 3], 3) → 1
  ([1, 1, 2, 2, 2, 2, 3], 1) → 2     ([1, 1, 2, 2, 2, 2, 3], 4) → -1
  ```

- [ ] **3. countZeroes**
  An array of 1s followed by 0s. Count the zeroes. Time O(log n).
  ```
  [1, 1, 1, 1, 0, 0] → 2     [1, 0, 0, 0, 0] → 4     [0, 0, 0] → 3     [1, 1, 1, 1] → 0
  ```

---

## Part B: Sliding window

- [ ] **4. findLongestSubstring** ★
  Length of the longest substring with all distinct characters. Time O(n).
  ```
  '' → 0     'rithmschool' → 7     'thisisawesome' → 6     'thecatinthehat' → 7
  'bbbbbb' → 1     'longestsubstring' → 8     'thisishowwedoit' → 6
  ```
  Also try `'abba'`. The answer is 2.

- [ ] **5. minSubArrayLen**
  Smallest length of a contiguous subarray (positive integers) whose sum is at least the target. Return `0` if none. Time O(n), space O(1).
  ```
  ([2, 3, 1, 2, 4, 3], 7) → 2
  ([2, 1, 6, 5, 4], 9) → 2
  ([3, 1, 7, 11, 2, 9, 8, 21, 62, 33, 19], 52) → 1
  ([1, 4, 16, 22, 5, 7, 8, 9, 10], 39) → 3
  ([1, 4, 16, 22, 5, 7, 8, 9, 10], 55) → 5
  ([4, 3, 3, 8, 1, 2, 3], 11) → 2
  ([1, 4, 16, 22, 5, 7, 8, 9, 10], 95) → 0
  ```

- [ ] **6. maxSubarraySum** ★ (two ways)
  Maximum sum of `n` consecutive elements, or `null` if the array is shorter than `n`. Time O(n), space O(1).
  ```
  ([100, 200, 300, 400], 2) → 700
  ([1, 4, 2, 10, 23, 3, 1, 0, 20], 4) → 39
  ([-3, 4, 0, -2, 6, -1], 2) → 5
  ([3, -2, 7, -4, 1, -1, 4, -2, 1], 2) → 5
  ([2, 3], 3) → null
  ```
  Also try an array where every number is negative.

---

## Part C: Multiple pointers

- [ ] **7. isSubsequence** ★
  Do the characters of the first string appear in the second, in the same order (not necessarily next to each other)? Time O(N + M), space O(1).
  ```
  ('hello', 'hello world') → true     ('sing', 'sting') → true
  ('abc', 'abracadabra') → true     ('abc', 'acb') → false
  ```
  Also try an empty first string.

- [ ] **8. averagePair**
  Given a **sorted** array and a target average, is there a pair whose average equals it? Time O(n), space O(1).
  ```
  ([1, 2, 3], 2.5) → true     ([1, 3, 3, 5, 6, 7, 10, 12, 19], 8) → true
  ([-1, 0, 3, 4, 5, 6], 4.1) → false     ([], 4) → false
  ```

---

## Part D: Frequency counter

- [ ] **9. findPair** ★ (two ways)
  An **unsorted** array and a number `n`. Is there a pair whose difference is `n`? (Read the examples: the sign of `n` matters less than you think.)
  ```
  ([6, 1, 4, 10, 2, 4], 2) → true       ([8, 6, 2, 4, 1, 0, 2, 5, 13], 1) → true
  ([4, -2, 3, 10], -6) → true           ([6, 1, 4, 10, 2, 4], 22) → false
  ([], 0) → false                       ([5, 5], 0) → true
  ([-4, 4], -8) → true                  ([-4, 4], 8) → true
  ([1, 3, 4, 6], -2) → true             ([0, 1, 3, 4, 6], -2) → true
  ([1, 2, 3], 0) → false
  ```
  Way 1: time O(n), space O(n). Way 2: time O(n log n), space O(1).

- [ ] **10. findAllDuplicates**
  Given an array of positive integers where some appear twice, return the ones that do. Order doesn't matter. Time O(n).
  ```
  [4, 3, 2, 7, 8, 2, 3, 1] → [2, 3]     [4, 3, 2, 1, 0] → []     [4, 3, 2, 1, 0, 1, 2, 3] → [1, 2, 3]
  ```

- [ ] **11. constructNote**
  Can the message be built from the letters? Each letter can be used once. Lowercase letters only. Time O(M + N), space O(N).
  ```
  ('aa', 'abc') → false     ('abc', 'dcba') → true     ('aabbcc', 'bcabcaddff') → true
  ```

- [ ] **12. areThereDuplicates** (two ways)
  Accepts any number of arguments (rest parameter `...args`). Return `true` if any value appears twice.
  ```
  (1, 2, 3) → false     (1, 2, 2) → true     ('a', 'b', 'c', 'a') → true
  ```
  Way 1: frequency counter, O(n) time, O(n) space. Way 2: sort and compare neighbours, O(n log n) time, O(1) space.

- [ ] **13. sameFrequency** ★
  Given two positive **integers**, do they have the same digits with the same frequency? Time O(n).
  ```
  (182, 281) → true     (34, 14) → false     (3589578, 5879385) → true     (22, 222) → false
  ```
  Test with real numbers, not strings.

---

## Scorecard (fill in at the end)

| Part | Attempted | Correct first time | STUCK |
|------|-----------|--------------------|-------|
| A. Divide and conquer (3) | | | |
| B. Sliding window (3) | | | |
| C. Multiple pointers (2) | | | |
| D. Frequency counter (5) | | | |

Anything marked `// STUCK` goes on the revisit list and is tested again tomorrow.
