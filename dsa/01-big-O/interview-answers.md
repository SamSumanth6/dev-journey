# Big O: Interview Questions and Answers

## Q1. What does Big O measure? Why not time the code with `performance.now()`?
**Answer:** Big O describes how the **runtime (or memory) of an algorithm grows as the input size grows**. It's usually quoted as the worst case, an upper bound on growth.

`performance.now()` gives a number that depends on the machine, CPU load, browser, and input. Big O ignores all of that and describes the *shape* of growth, so algorithms can be compared on any hardware.

## Q2. Why do we drop constants and smaller terms? Simplify each: O(2n), O(n + 500), O(n² + n), O(3n² + 5n + 20)
**Answer:** Big O is about behaviour as n becomes very large. The dominant term swamps everything else, and constants don't change the growth shape.

- O(2n) → **O(n)**
- O(n + 500) → **O(n)**
- O(n² + n) → **O(n²)**
- O(3n² + 5n + 20) → **O(n²)**

Example: with n = 1,000,000, n² = 10¹² while the extra n is only 10⁶, about 0.0001% of the total.

## Q3. What is the time complexity of each snippet?

```javascript
// A
function a(arr) {
  for (let i = 0; i < arr.length; i++) console.log(arr[i]);
  for (let j = 0; j < arr.length; j++) console.log(arr[j]);
}

// B
function b(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) console.log(arr[i], arr[j]);
  }
}

// C
function c(n) {
  while (n > 1) {
    n = n / 2;
  }
}

// D
function d(arr, other) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < other.length; j++) console.log(arr[i], other[j]);
  }
}
```

**Answer:**
- **A: O(n).** Two separate loops: n + n = 2n → O(n). Sequential loops add.
- **B: O(n²).** A nested loop over the same array is n × n. Nested loops multiply.
- **C: O(log n).** n is halved each iteration, so the loop runs log₂(n) times.
- **D: O(n × m).** The loops run over two different inputs, so each needs its own variable.

## Q4. In snippet D, someone says "that's O(n²)". Are they right?
**Answer:** No. `arr` and `other` can have different lengths. If `arr` has 10 items and `other` has 1,000,000, it's not n². It's **O(n × m)**. It's only O(n²) if both have the same length n. In interviews, always use a separate variable for each input.

## Q5. What is the space complexity of each? What is the difference between auxiliary space and input space?

```javascript
// E
function e(arr) {
  let total = 0;
  for (const x of arr) total += x;
  return total;
}

// F
function f(arr) {
  return arr.map(x => x * 2);
}
```

**Answer:**
- **E: O(1) auxiliary.** Only `total` is stored, no matter how big the array is.
- **F: O(n) auxiliary.** `map` creates a new array of the same size.

**Input space** is the memory taken by the input itself. **Auxiliary space** is the *extra* memory the algorithm allocates. In interviews, "space complexity" usually means auxiliary space, but say which you mean.

## Q6. What does O(log n) mean in plain terms? Give a real example and say what happens to the work when the input doubles.
**Answer:** Each step cuts the remaining work by a fixed fraction (usually half). Doubling the input adds only **one more step**.

Example: **binary search** on a sorted array. 1,000,000 items take about 20 steps (2²⁰ ≈ 1M), and 2,000,000 items take about 21. Snippet C in Q3 is the same pattern.

## Q7. You have 1 million items. Approach 1 is O(n²), approach 2 is O(n log n). Roughly how many operations does each take? Which would you choose? Can the "worse" Big O ever win?
**Answer:**
- O(n²): 1,000,000² = **10¹² operations** (about a trillion)
- O(n log n): 1,000,000 × ~20 = **about 20 million operations**

That's roughly 50,000× faster, so choose O(n log n). The "worse" Big O can win when n is small, because constants matter there. Example: insertion sort (O(n²)) beats merge sort on tiny arrays, which is why real sort implementations switch to insertion sort for small chunks. It can also win when the "better" algorithm has a huge constant or uses much more memory.

## Q8. What is the time complexity of these array built-ins (size n): `push`, `pop`, `shift`, `unshift`, `indexOf`, `includes`, `sort`, and `arr[i]`?
**Answer:**

| Operation | Time | Why |
|---|---|---|
| `arr[i]` | O(1) | direct index lookup |
| `push` | O(1) amortized | adds at the end |
| `pop` | O(1) | removes from the end |
| `shift` | O(n) | removes the first item, so every other item moves down |
| `unshift` | O(n) | adds at the start, so every other item moves up |
| `indexOf` | O(n) | scans the array |
| `includes` | O(n) | scans the array |
| `sort` | O(n log n) | comparison sort |