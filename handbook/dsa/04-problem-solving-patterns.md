# Problem Solving Patterns

## Why patterns
Many problems share a shape. Recognising the shape lets you skip the brute-force nested loop (usually O(n²)) and use a known strategy.

| Pattern | Use it when | Time | Space |
|---|---|---|---|
| Frequency counter | comparing collections, counting, duplicates, anagrams | O(n) | O(n) |
| Multiple pointers | sorted data, pairs, or a condition moving inward | O(n) | O(1) |
| Sliding window | best or longest contiguous subarray or substring | O(n) | O(1) |
| Divide and conquer | sorted or splittable data, discard half each step | O(log n) | O(1) |

## Frequency counter
Count occurrences in an object, then compare or look up the counts instead of nesting loops. Object lookups and inserts are O(1).

```javascript
// Anagram: same letters, same counts
function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const counts = {};
  for (const ch of a) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of b) {
    if (!counts[ch]) return false;
    counts[ch]--;
  }
  return true;
}
```
- Two separate loops add: O(n). Space is O(k) for k distinct characters
- Trade-off: extra memory for speed
- Check the lengths first, because it's a cheap early exit

## Multiple pointers
Two indexes move through sorted data based on a condition.

```javascript
// First pair in a sorted array that sums to zero
function sumZero(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === 0) return [arr[left], arr[right]];
    if (sum > 0) right--;
    else left++;
  }
  return undefined;
}
```
- Sorted order tells you which pointer to move
- Each pointer moves at most n steps in total: O(n) time, O(1) space
- Another use: counting unique values in a sorted array with one pointer that trails the other

## Sliding window
Keep a window over a contiguous section. Subtract what leaves and add what enters, instead of recomputing.

```javascript
// Maximum sum of k consecutive numbers
function maxSubarraySum(arr, k) {
  if (arr.length < k) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  let max = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    max = Math.max(max, windowSum);
  }
  return max;
}
```
- Brute force is O(n × k), and sliding window is O(n)
- Always handle the case where the input is shorter than the window

## Divide and conquer
Split the data and discard part of it at each step.

```javascript
// Binary search on a sorted array
function binarySearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
```
- Halving each step gives O(log n): 1,000,000 items take about 20 steps
- Requires **sorted** data
- Merge sort and quicksort also use divide and conquer (O(n log n))

## Choosing a pattern
1. Sorted input and a pair or condition? Multiple pointers
2. Contiguous section of fixed or variable size? Sliding window
3. Comparing counts or looking for duplicates? Frequency counter
4. Sorted and searching for a value? Divide and conquer
5. None of the above? Brute force first, state its complexity, then look for the pattern

## Interview checklist
1. Start with the brute force and state its complexity
2. Name the pattern, and say why it fits
3. State the new time and space, and what you traded
4. Handle edge cases: empty input, input shorter than the window, a single item