# Problem Solving Patterns: Course Problems

How to use this file: read the problem, try it in `practice.js` with the plan in comments first, then open the solution to compare.
Solutions marked **(slides)** are from the course PDF. Solutions marked **(mine)** are not in the PDF.

---

## Problem Solving Approach warm-ups
The slides give these as exercises with no solution.

**1. Add two numbers.** Write a function that takes two numbers and returns their sum.
**2. Character count.** Write a function that takes in a string and returns counts of each character in the string.

Run the five steps on each: understand, explore examples, break it down, solve or simplify, look back and refactor.

---

## Frequency counter

### Problem 1: same
Write `same(arr1, arr2)`. Return `true` if every value in `arr1` has its corresponding value **squared** in `arr2`. The frequency of values must be the same.
```
same([1,2,3], [4,1,9])  // true
same([1,2,3], [1,9])    // false
same([1,2,1], [4,4,1])  // false (must be same frequency)
```

<details>
<summary>Solution (slides)</summary>

```javascript
// Naive solution: O(n²)
function same(arr1, arr2){
  if(arr1.length !== arr2.length){
    return false;
  }
  for(let i = 0; i < arr1.length; i++){
    let correctIndex = arr2.indexOf(arr1[i] ** 2)
    if(correctIndex === -1) {
      return false;
    }
    arr2.splice(correctIndex,1)
  }
  return true
}

// Refactored: O(n)
function same(arr1, arr2){
  if(arr1.length !== arr2.length){
    return false;
  }
  let frequencyCounter1 = {}
  let frequencyCounter2 = {}
  for(let val of arr1){
    frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1
  }
  for(let val of arr2){
    frequencyCounter2[val] = (frequencyCounter2[val] || 0) + 1
  }
  for(let key in frequencyCounter1){
    if(!(key ** 2 in frequencyCounter2)){
      return false
    }
    if(frequencyCounter2[key ** 2] !== frequencyCounter1[key]){
      return false
    }
  }
  return true
}
```

**Notes**
- Naive: the loop runs n times and `indexOf` and `splice` each cost up to n inside it, so O(n²). It also changes `arr2` as a side effect
- Refactored: three separate loops add up to O(n), at the cost of O(n) memory for the two objects
- `for (let key in ...)` gives string keys. `key ** 2` converts them to numbers, so it works, but it's easy to forget
- The length check at the top is a cheap early exit

</details>

### Problem 2: validAnagram
Given two strings, return `true` if the second is an anagram of the first. An anagram is formed by rearranging the letters of another, such as `cinema` from `iceman`.
```
validAnagram('', '')                           // true
validAnagram('aaz', 'zza')                     // false
validAnagram('anagram', 'nagaram')             // true
validAnagram("rat","car")                      // false
validAnagram('awesome', 'awesom')              // false
validAnagram('qwerty', 'qeywrt')               // true
validAnagram('texttwisttime', 'timetwisttext') // true
```

<details>
<summary>Solution (mine; the slides give no solution)</summary>

```javascript
// O(n) time, O(k) space (k = distinct characters)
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
```

**Notes**
- The length check is an early exit and keeps the second loop safe
- `!counts[ch]` catches both a missing letter and a letter whose count is used up
- Empty strings pass, because there is nothing to compare

</details>

---

## Multiple pointers

### Problem 3: sumZero
Given a **sorted** array of integers, return the first pair whose sum is 0 as an array, or `undefined` if no pair exists.
```
sumZero([-3,-2,-1,0,1,2,3]) // [-3,3]
sumZero([-2,0,1,3])         // undefined
sumZero([1,2,3])            // undefined
```

<details>
<summary>Solution (slides)</summary>

```javascript
// Naive solution: O(n²) time, O(1) space
function sumZero(arr){
  for(let i = 0; i < arr.length; i++){
    for(let j = i+1; j < arr.length; j++){
      if(arr[i] + arr[j] === 0){
        return [arr[i], arr[j]];
      }
    }
  }
}

// Refactored (multiple pointers): O(n) time, O(1) space
function sumZero(arr){
  let left = 0;
  let right = arr.length - 1;
  while(left < right){
    let sum = arr[left] + arr[right];
    if(sum === 0){
      return [arr[left], arr[right]];
    } else if(sum > 0){
      right--;
    } else {
      left++;
    }
  }
}
```

**Notes**
- Sorted order tells you which pointer to move. A positive sum means the right value is too large, so `right--`. A negative sum means the left value is too small, so `left++`
- Each pointer moves one way, so there are at most n steps in total
- `left < right` stops a value from pairing with itself, the same reason the naive version starts `j` at `i + 1`

</details>

### Problem 4: countUniqueValues
Given a **sorted** array (it may contain negatives), return the number of unique values.
```
countUniqueValues([1,1,1,1,1,2])                  // 2
countUniqueValues([1,2,3,4,4,4,7,7,12,12,13])     // 7
countUniqueValues([])                             // 0
countUniqueValues([-2,-1,-1,0,1])                 // 4
```

<details>
<summary>Solution (mine; the slides give no solution)</summary>

```javascript
// O(n) time, O(1) space
function countUniqueValues(arr) {
  if (arr.length === 0) return 0;
  let i = 0;
  for (let j = 1; j < arr.length; j++) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
  }
  return i + 1;
}
```

**Notes**
- `i` marks the last unique value, and `j` scouts ahead
- The answer is `i + 1` because `i` is an index, not a count
- Handle the empty array first, or `i + 1` would return 1
- This changes the input array. To avoid that, start a counter at 1 and add 1 whenever `arr[j] !== arr[j - 1]`

</details>

---

## Sliding window

### Problem 5: maxSubarraySum
Given an array of integers and a number `n`, return the maximum sum of `n` consecutive elements. Return `null` if the array is shorter than `n`.
```
maxSubarraySum([1,2,5,2,8,1,5],2) // 10
maxSubarraySum([1,2,5,2,8,1,5],4) // 17
maxSubarraySum([4,2,1,6],1)       // 6
maxSubarraySum([4,2,1,6,2],4)     // 13
maxSubarraySum([],4)              // null
```

<details>
<summary>Solution (slides)</summary>

```javascript
// Naive solution: labelled O(n²) on the slide
function maxSubarraySum(arr, num) {
  if ( num > arr.length){
    return null;
  }
  var max = -Infinity;
  for (let i = 0; i < arr.length - num + 1; i ++){
    temp = 0;
    for (let j = 0; j < num; j++){
      temp += arr[i + j];
    }
    if (temp > max) {
      max = temp;
    }
  }
  return max;
}

// Refactored (sliding window): O(n)
function maxSubarraySum(arr, num){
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
```

**Notes**
- The naive loop is more exactly O(n × k), where k is the window size. It only becomes n² when k is about n
- In the naive version, `temp = 0` has no `let` or `const`, so it silently creates a global variable. Declare it inside the loop
- In the refactored version, `maxSum` starts at 0 but is immediately overwritten by the first window's sum, so negative arrays still work. Starting a running maximum at 0 would be wrong, so be careful if you restructure it
- The second loop starts at `num` because indexes 0 to `num - 1` already formed the first window

</details>

---

## Divide and conquer

### Problem 6: search
Given a **sorted** array of integers and a value, return the index where the value is located, or `-1` if it isn't found.
```
search([1,2,3,4,5,6],4)  // 3
search([1,2,3,4,5,6],6)  // 5
search([1,2,3,4,5,6],11) // -1
```

<details>
<summary>Solution (slides)</summary>

```javascript
// Naive solution: linear search, O(n)
function search(arr, val){
  for(let i = 0; i < arr.length; i++){
    if(arr[i] === val){
      return i;
    }
  }
  return -1;
}

// Refactored: binary search, O(log n)
function search(array, val) {
  let min = 0;
  let max = array.length - 1;
  while (min <= max) {
    let middle = Math.floor((min + max) / 2);
    let currentElement = array[middle];
    if (array[middle] < val) {
      min = middle + 1;
    }
    else if (array[middle] > val) {
      max = middle - 1;
    }
    else {
      return middle;
    }
  }
  return -1;
}
```

**Notes**
- Each step discards half of the remaining items, so 1,000,000 items take about 20 steps
- It needs **sorted** data. Without order, discarding half is a guess
- The loop uses `<=`. With `<`, a range of one item would be skipped
- `min = middle + 1` and `max = middle - 1` skip the middle item, which was already checked
- `currentElement` is declared but never used. You can delete it

</details>

---

## Self-test (answer from memory, then open)

**Q1.** Why is `same([1,2,1], [4,4,1])` false, and what does it show about frequency counters?
<details><summary>Answer</summary>The value 1 appears twice in the first array, so 1 must appear twice in the second, but it appears once. Checking that the squares exist isn't enough: the counts must match.</details>

**Q2.** Why is `indexOf` inside a loop O(n²)?
<details><summary>Answer</summary>The loop runs n times, and each `indexOf` scans up to n items. A built-in method inside a loop multiplies its own cost by the loop count.</details>

**Q3.** Why must the array be sorted for `sumZero` with two pointers?
<details><summary>Answer</summary>Sorted order tells you which pointer to move. Without it, "the sum is too big" doesn't say which value to change.</details>

**Q4.** In the sliding window, why does the second loop start at `num` and not 0?
<details><summary>Answer</summary>Indexes 0 to num - 1 already formed the first window. From index num onward, each step adds the new item and drops the one that left.</details>

**Q5.** Why can't binary search run on an unsorted array?
<details><summary>Answer</summary>It discards half the data based on the middle item. That's only valid when everything on one side is smaller and everything on the other side is larger.</details>

**Q6.** Which pattern for each, and what does it cost? (a) two strings are anagrams (b) maximum sum of 5 consecutive items (c) pair in a sorted array with a target sum (d) find a value in a sorted array of a million items
<details><summary>Answer</summary>(a) frequency counter, O(n) · (b) sliding window, O(n) · (c) multiple pointers, O(n) · (d) divide and conquer, O(log n).</details>