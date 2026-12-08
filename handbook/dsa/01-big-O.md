# Big O Notation

## What it is
Big O describes how an algorithm's **time or memory grows as input size (n) grows**. It usually means the worst case, an upper bound on growth. It ignores hardware, so algorithms can be compared fairly.

## Simplification rules
1. **Drop constants:** O(2n) → O(n)
2. **Drop smaller terms:** O(n² + n) → O(n²)
3. **Sequential steps add:** two separate loops → O(n + n) = O(n)
4. **Nested steps multiply:** loop inside loop → O(n × n) = O(n²)
5. **Different inputs get different variables:** loops over `arr` and `other` → O(n × m), not O(n²)

## Common complexities (fastest to slowest)
| Big O | Name | Example |
|---|---|---|
| O(1) | Constant | `arr[i]`, `push`, `pop` |
| O(log n) | Logarithmic | binary search, halving a number in a loop |
| O(n) | Linear | single loop, `indexOf`, `includes` |
| O(n log n) | Linearithmic | efficient sorting (`sort`) |
| O(n²) | Quadratic | nested loop over the same array |
| O(2ⁿ) | Exponential | naive recursive Fibonacci |

## Reading code
- Single loop over input → O(n)
- Nested loop, same input → O(n²)
- Nested loop, two inputs → O(n × m)
- Value cut in half each step → O(log n)
- No loops, fixed steps → O(1)

## O(log n)
Each step removes a fixed fraction (usually half) of the remaining work. Doubling the input adds only **one extra step**: 1,000,000 items ≈ 20 steps, 2,000,000 ≈ 21.

## Scale intuition (n = 1,000,000)
| Complexity | Operations |
|---|---|
| O(n) | 1 million |
| O(n log n) | ~20 million |
| O(n²) | 1 trillion |

A smaller Big O can lose on tiny inputs because constants dominate there (e.g. insertion sort beats merge sort on very small arrays).

## Space complexity
- **Auxiliary space:** extra memory the algorithm allocates. This is what "space complexity" usually means.
- **Input space:** memory used by the input itself.
- Sum with a single variable → O(1). `map` creating a new array → O(n).
- The returned output is conventionally not counted as auxiliary space.

## Array method costs
| Operation | Time |
|---|---|
| `arr[i]` | O(1) |
| `push` / `pop` | O(1) |
| `shift` / `unshift` | O(n), every element is re-indexed |
| `indexOf` / `includes` | O(n) |
| `sort` | O(n log n) |

## Brute-force pair checking
```javascript
for (let i = 0; i < nums.length; i++) {
  for (let j = i + 1; j < nums.length; j++) {
    // compare nums[i] and nums[j]
  }
}
```
- `j = i + 1` avoids pairing an element with itself and avoids checking the same pair twice.
- Time O(n²), space O(1).

## Value vs position
When comparing inside a loop, decide whether you mean the same **value** (`nums[a] === nums[b]`) or the same **position** (`a === b`). Duplicates break value comparisons when the problem is about a specific index.

## Interview checklist
1. State time **and** space complexity for every solution.
2. Use separate variables for separate inputs.
3. Mention the brute force first, then say how you'd improve it.
4. Say whether you count output space.