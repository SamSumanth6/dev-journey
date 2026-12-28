# Full Recap, Day 2 of 2: Everything Older (newest first)

Order: Problem Solving Patterns (course section 5), then Problem Solving Approach, then Arrays and Objects, then Big O.
Statements only. Write your attempts in `day-02.js`, in the same folder.
Run with: `node dsa/revision/02-recap-full/day-02.js`

About 2 hours. The ★ problems are the minimum day (about 50 minutes).
This material is older and simpler than Day 1, so it should go faster.

## Rules

- No peeking at any solution file, the course or the handbook. No pasted answers from other tools.
- For each problem, write in this order: **pattern** and why, **plan** (comments), **code**, **time and space** (comment), then **tests**, including one edge case of your own.
- "Two ways" means `xBruteForce` first, then `x`. Every function gets its own name.
- Every comment starts with `//`. Run the file after each problem and read the **whole** output.
- Turn on **Auto Save**, and press `Ctrl+S` anyway. Commit after each part.
- Stuck for 10 minutes? Write what you have, mark it `// STUCK`, and move on.
- Tick a box only when the outputs match.

---

## Part A: Problem Solving Patterns (course section 5)

- [ ] **1. search** ★ (two ways)
  Given a **sorted** array and a value, return its index, or `-1`.
  ```
  ([1, 2, 3, 4, 5, 6], 4) → 3     ([1, 2, 3, 4, 5, 6], 6) → 5
  ([1, 2, 3, 4, 5, 6], 11) → -1   ([], 1) → -1
  ```
  Way 1: linear search, O(n). Way 2: binary search, O(log n).

- [ ] **2. countUniqueValues**
  Count the unique values in a **sorted** array (it may contain negatives). Time O(n), space O(1).
  ```
  [1, 1, 1, 1, 1, 2] → 2     [1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13] → 7
  [] → 0     [-2, -1, -1, 0, 1] → 4
  ```

- [ ] **3. sumZero** ★ (two ways)
  Given a **sorted** array, return the first pair that sums to 0, or `undefined`.
  ```
  [-3, -2, -1, 0, 1, 2, 3] → [-3, 3]     [-2, 0, 1, 3] → undefined     [1, 2, 3] → undefined
  ```
  Way 1: brute force, O(n²). Way 2: two pointers, O(n).

- [ ] **4. validAnagram** ★
  Return `true` if the second string is an anagram of the first. Time O(n).
  ```
  ('', '') → true     ('aaz', 'zza') → false     ('anagram', 'nagaram') → true
  ('rat', 'car') → false     ('awesome', 'awesom') → false
  ('qwerty', 'qeywrt') → true     ('texttwisttime', 'timetwisttext') → true
  ```

- [ ] **5. same** (two ways)
  Return `true` if every value in `arr1` has its **square** in `arr2`, with the same frequency.
  ```
  ([1, 2, 3], [4, 1, 9]) → true     ([1, 2, 3], [1, 9]) → false     ([1, 2, 1], [4, 4, 1]) → false
  ```
  Way 1: brute force with `indexOf`, O(n²). Way 2: two frequency counters, O(n).

---

## Part B: Problem Solving Approach (course section 3)

For these three, write the five steps as comments first: understand the problem, examples, plan, solve, look back.

- [ ] **6. firstUniqueChar** ★
  Return the first character that appears only once, or `null`.
  ```
  'swiss' → 'w'     'aabb' → null     'leetcode' → 'l'     '' → null     'z1' → 'z'
  ```
  Careful: loop over the **string** in the second pass, not over the object.

- [ ] **7. charCount**
  Return an object with the count of each character in a string.
  ```
  'hello' → { h: 1, e: 1, l: 2, o: 1 }     '' → {}     'aaaa' → { a: 4 }
  ```

- [ ] **8. addTwo**
  Return the sum of two numbers. Decide what should happen for `'2'` and `'3'`, and for `'hello'`, and write your decision in a comment.
  ```
  (2, 3) → 5     (-1, 1) → 0
  ```

---

## Part C: Arrays and Objects (course section 2)

- [ ] **9. reverseCopy** (two ways)
  Return a new array with the items in reverse order. Don't use the built-in `reverse()`.
  ```
  [1, 2, 3] → [3, 2, 1]     [] → []     [5] → [5]
  ```
  Way A: build it with `unshift`. Way B: build it with `push`. State the complexity of each, and say why they differ.

---

## Part D: Big O (course section 1), newest first

- [ ] **10. productExceptSelf** ★ (two ways, no division)
  `result[i]` is the product of every element except `nums[i]`.
  ```
  [1, 2, 3, 4] → [24, 12, 8, 6]     [2, 2, 3] → [6, 6, 4]     [1, 0, 3] → [0, 3, 0]
  [3] → [1]     [0, 0] → [0, 0]
  ```
  Brute force: O(n²). Improved: O(n) time, with no extra space beyond the output.

- [ ] **11. twoSum** ★ (two ways)
  Return the indices of the two numbers that add up to `target`. Exactly one answer exists, and you can't use the same element twice.
  ```
  ([2, 7, 11, 15], 9) → [0, 1]     ([3, 2, 4], 6) → [1, 2]
  ([3, 3], 6) → [0, 1]     ([1, 4, 7, 3, 9, 10, 3], 6) → [3, 6]
  ```

- [ ] **12. containsDuplicate** (two ways)
  Return `true` if any value appears at least twice.
  ```
  [1, 2, 3, 1] → true     [1, 2, 3, 4] → false     [7] → false     [5, 3] → false     [] → false
  ```
  Brute force: nested loops. Improved: frequency counter. Say what the improved one costs in space.

---

## Part E: Pattern spotting (one line each, no code)

Name the pattern and the time complexity. Write the answers as comments at the bottom of the file.

1. Find the longest stretch of a list in which no value repeats.
2. Check whether a string is a palindrome without making a copy of it.
3. Find the best total of 7 consecutive days of sales.
4. Find a value in a sorted list of 50 million items.
5. Find which words appear more than once in a book.
6. Find a pair that adds to a target in a sorted list.

---

## Part F: Five questions (answer in comments, from memory)

1. What does Big O measure, and why not use `performance.now()`?
2. What is O(log n) in plain words? What happens to the work when the input doubles?
3. Why is `shift` O(n) but `push` O(1)? What does that make a loop that calls `unshift` n times?
4. What are the costs of inserting, removing and accessing by key in an object? And of searching for a **value**?
5. Why is the improved `containsDuplicate` faster, and what does it cost you in return?

---

## Scorecard (fill in at the end)

| Part | Attempted | Correct first time | STUCK |
|------|-----------|--------------------|-------|
| A. Patterns (5) | | | |
| B. Approach (3) | | | |
| C. Arrays and objects (1) | | | |
| D. Big O (3) | | | |
| E. Pattern spotting (6) | | | |
| F. Questions (5) | | | |

Anything marked `// STUCK` goes on the revisit list.
