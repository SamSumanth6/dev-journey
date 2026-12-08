# Big O Notation

## What it is
Big O describes how an algorithm's **time or memory grows as the input size (n) grows**. It ignores hardware, language and exact timings, so algorithms can be compared fairly on any machine. It describes the *shape* of growth, not the exact number of steps.

## Best, average and worst case
- **Worst case:** the most work for any input of size n. Big O usually means this, as an upper bound.
- **Best case:** the least work (e.g. the item you're searching for is first).
- **Average case:** the expected work over typical inputs.
- **Amortized:** the average cost per operation over a long sequence, when occasional operations are expensive but most are cheap (e.g. appending to a dynamic array).

In interviews, state the worst case unless asked otherwise.

## Simplification rules
1. **Drop constants:** O(2n) → O(n), O(500) → O(1)
2. **Drop smaller terms:** O(n² + n) → O(n²)
3. **Sequential steps add:** two separate loops → O(n + n) = O(n)
4. **Nested steps multiply:** a loop inside a loop → O(n × n) = O(n²)
5. **Different inputs, different variables:**
   - nested loops over `a` and `b` → O(a × b)
   - sequential loops over `a` then `b` → O(a + b)
   - neither can be simplified to n unless the inputs are the same size
6. **Drop the log base:** O(log₂ n) = O(log₁₀ n) = O(log n), since changing base only multiplies by a constant.

## Common complexities (fastest to slowest)
| Big O | Name | Typical example |
|---|---|---|
| O(1) | Constant | direct lookup by index or key |
| O(log n) | Logarithmic | binary search, halving the input each step |
| O(n) | Linear | one pass over the input |
| O(n log n) | Linearithmic | efficient sorting (merge sort, quicksort on average) |
| O(n²) | Quadratic | nested loops over the same input |
| O(2ⁿ) | Exponential | naive recursive Fibonacci, generating all subsets |
| O(n!) | Factorial | generating all permutations |

## Reading code
| What you see | Complexity |
|---|---|
| Fixed number of steps, no loops over input | O(1) |
| One loop over the input | O(n) |
| Value or range halved each step | O(log n) |
| Loop that does O(log n) work inside | O(n log n) |
| Loop inside a loop, same input | O(n²) |
| Loop inside a loop, two inputs | O(a × b) |
| Recursion that branches into two calls per level | roughly O(2ⁿ) |

## O(log n)
Each step removes a fixed fraction (usually half) of the remaining work. Doubling the input adds only **one extra step**: 1,000,000 items ≈ 20 steps, 2,000,000 ≈ 21. If you see a problem that repeatedly halves the data, think log n.

## Scale intuition (n = 1,000,000)
| Complexity | Approximate operations |
|---|---|
| O(log n) | 20 |
| O(n) | 1 million |
| O(n log n) | 20 million |
| O(n²) | 1 trillion |
| O(2ⁿ) | beyond any computer |

A smaller Big O can lose on tiny inputs because constants and overhead dominate there. For example, insertion sort (O(n²)) can beat merge sort (O(n log n)) on very small arrays.

## Space complexity
- **Auxiliary space:** the extra memory the algorithm allocates. This is what "space complexity" usually means.
- **Input space:** the memory taken by the input itself.
- A fixed number of variables → O(1).
- Building a new structure proportional to the input → O(n).
- **Recursion uses the call stack:** a recursive function that goes n levels deep uses O(n) space, even with no arrays or objects.
- The returned output is conventionally not counted as auxiliary space. Say so when you state it.
- **Time-space trade-off:** you can often make an algorithm faster by using more memory (e.g. storing results to avoid recomputing). Name the trade-off in interviews.

## Hidden costs
Code can look like one line and still cost O(n):
- Copying or slicing a collection
- Searching inside a collection from within a loop (a loop that does an O(n) search per iteration is O(n²))
- Concatenating strings repeatedly
- Sorting inside a loop

Always ask what each operation costs, not only how many loops there are.

## How to analyze an algorithm
1. Identify the input(s) and name each one (n, m, ...).
2. Find the loops and recursion, and how much the work shrinks or grows each step.
3. Multiply nested work, add sequential work.
4. Include the cost of any built-in operation called inside.
5. Drop constants and smaller terms.
6. Do the same for space.

## Big O vs Omega vs Theta
- **Big O (O):** upper bound, "no worse than".
- **Omega (Ω):** lower bound, "no better than".
- **Theta (Θ):** tight bound, both.

In everyday interviews, "Big O" is used loosely for the typical or worst-case growth.

## Interview checklist
1. State time **and** space complexity for every solution.
2. Use separate variables for separate inputs.
3. Start with the brute force, state its complexity, then improve it.
4. Say whether you count output space, and whether you mean worst or average case.
5. Mention the trade-off if you use extra memory to gain speed.