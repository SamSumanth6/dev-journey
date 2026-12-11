# Problem Solving Patterns: Interview Questions and Answers

## Q1. Why learn patterns? What are they, and what problem makes you think of each?
**Answer:** Many problems share a shape. Once you recognise the shape, you reach for a known strategy instead of starting from brute force, which is usually a nested loop at O(n²).

| Pattern | Think of it when... |
|---|---|
| Frequency counter | you compare collections, count occurrences, or check duplicates, anagrams or "same values" |
| Multiple pointers | the input is sorted (or order matters) and you look for pairs or a condition moving from the ends inward |
| Sliding window | you need the best or longest *contiguous* subarray or substring |
| Divide and conquer | the data is sorted or splittable, and you can discard half at each step |

## Q2. Frequency counter: the idea, the data structure, the cost?
**Answer:** Count how often each value appears in an object (or Map), then compare or look up the counts instead of searching with a nested loop. Object lookups and inserts are O(1).

- Nested loop: O(n²) time, O(1) space
- Frequency counter: **O(n) time, O(n) space** (really O(k), where k is the number of distinct values)

You trade memory for speed.

## Q3. Anagram check: the steps, and the complexity?
**Answer:**
1. If the lengths differ, return `false`
2. Loop over the first string and count each letter in an object
3. Loop over the second string. If a letter is missing from the object or its count is 0, return `false`. Otherwise subtract 1
4. Return `true`

**O(n) time.** Two separate loops add, so n + n = O(n). **O(k) space** for the counts object.

## Q4. Multiple pointers: the idea?
**Answer:** Use two (or more) indexes that move through the data based on a condition, usually one at the start and one at the end moving inward. The input usually needs to be **sorted**, because that's what tells you which pointer to move.

Example, find a pair that sums to zero in a sorted array: if the sum is positive, move the right pointer left. If negative, move the left pointer right. If zero, you've found it.

**O(n) time, O(1) space.** Each pointer moves at most n steps in total, against O(n²) for checking every pair.

## Q5. Sliding window: what is it, and why O(n)?
**Answer:** A window is a contiguous section of an array or string. You slide it along, dropping the element that leaves and adding the one that enters, instead of recomputing from scratch. It suits "maximum sum of k consecutive items" and "longest substring with a condition".

Brute force recomputes the sum of k items at each of about n positions: **O(n × k)**. Sliding window does one subtraction and one addition per step: **O(n) time, O(1) space**.

## Q6. Divide and conquer: what is it, an example, and its cost?
**Answer:** Split the problem into smaller pieces and solve each, usually discarding part of the data at every step. **Binary search** on a sorted array is the standard example: check the middle, then discard the half that can't contain the target.

It's **O(log n)**. Each step halves the data, so doubling the input adds just one more step: 1,000,000 items take about 20 steps. Merge sort and quicksort also use divide and conquer and run in O(n log n).

## Q7. Which pattern for each?
- **(a) Sorted array, find a pair that sums to zero: multiple pointers.** The array is sorted, so one pointer at each end can move inward depending on whether the sum is too big or too small. O(n) time, O(1) space.
- **(b) Maximum sum of 3 consecutive numbers: sliding window.** "Consecutive" means a contiguous window of fixed size, so slide it and update the sum instead of recomputing. O(n) time.
- **(c) Same values ignoring order: frequency counter.** Count the occurrences in each array and compare the counts. O(n) time, O(n) space.
- **(d) Position of a value in a sorted array of 1,000,000 numbers: divide and conquer (binary search).** Sorted data lets you discard half each step, so about 20 steps.

## Q8. Improve Contains Duplicate
Keep an object (or a `Set`) of the values seen so far. For each number, check whether it's already there (an O(1) lookup). If it is, return `true`. Otherwise add it and continue.

```javascript
function containsDuplicate(nums) {
  const seen = {};
  for (const n of nums) {
    if (seen[n]) return true;
    seen[n] = true;
  }
  return false;
}
```

- Before: O(n²) time, O(1) space
- After: **O(n) time, O(n) space**
- What you gave up: **memory**. The object grows with the number of distinct values. This is the time-space trade-off from Big O.