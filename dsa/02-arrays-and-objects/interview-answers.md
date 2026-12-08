# Arrays and Objects: Interview Questions and Answers

## Q1. Why is `arr[i]` O(1) but `indexOf` O(n)? What does the computer do differently?
**Answer:** An array stores its items next to each other in memory, so the computer can calculate where item `i` lives directly (start position + i × item size) and jump there. It takes the same effort for any array size, so it's O(1).

`indexOf` doesn't know where the value is. It has to check item 0, then 1, then 2, and so on until it finds a match. In the worst case it checks all n items, so it's O(n).

## Q2. Why are `push`/`pop` O(1) but `shift`/`unshift` O(n)? Use a 5-item array.
**Answer:** Take `[a, b, c, d, e]`.
- `push('f')` puts `f` at index 5. Nothing else changes. `pop()` removes `e` at index 4. Nothing else changes. Both are O(1).
- `shift()` removes `a` at index 0, so `b` must become index 0, `c` index 1, `d` index 2, and `e` index 3. Every remaining item gets a new index. `unshift('z')` does the reverse: every item moves up by one to make room at index 0.

With n items, that's n re-indexing steps, so O(n).

## Q3. Time complexity of these operations on an object?
**Answer:**
| Operation | Time | Why |
|---|---|---|
| Insert a key | O(1) | the key is turned into a location, nothing else moves |
| Remove a key | O(1) | same |
| Access a value by key | O(1) | same |
| Search for a value (key unknown) | O(n) | you must check every entry |

Objects trade order for speed: a lookup by key doesn't depend on how many keys the object has.

## Q4. What do `Object.keys`, `Object.values`, `Object.entries` and `hasOwnProperty` cost?
**Answer:**
- `Object.keys`, `Object.values`, `Object.entries`: **O(n)**. Each builds a new array containing all n keys, values or pairs.
- `hasOwnProperty`: **O(1)**. It's a direct lookup of one key.

## Q5. When would you choose an object over an array, and an array over an object? Give one example of each.
**Answer:**
- **Choose an array** when order matters, or when you'll loop over items and access them by position. Example: a list of tasks in the order they were added, or the top 10 scores.
- **Choose an object** when you need fast access by a name or id, and order doesn't matter. Example: user profiles looked up by user id, or counting how often each word appears.

## Q6. Time complexity of this function?
```javascript
function f(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.unshift(arr[i]);
  }
  return result;
}
```
**Answer:** **O(n²).** The loop runs n times, and each `unshift` is O(n) because it shifts every item already in `result`. n × n = O(n²). It looks like one loop, but a built-in method inside the loop has its own cost. The fix is `push` and then reverse once at the end: O(n) + O(n) = O(n).

## Q7. "Arrays are bad because inserting in the middle is slow." Are they right? What's the real trade-off between arrays and objects?
**Answer:** Partly. Inserting or removing in the middle or at the start of an array is O(n) because later items have to move. But "bad" depends on what you need. Arrays are fast for ordered data and access by position, and objects are fast for access by key.

| | Array | Object |
|---|---|---|
| Access | O(1) by index | O(1) by key |
| Search by value | O(n) | O(n) |
| Insert/remove at the end | O(1) | O(1) |
| Insert/remove at the start or middle | O(n) | O(1) |
| Order | ordered | not meant to be relied on |
| Best for | ordered lists | fast lookup by name |

The real trade-off is **order against fast key-based access**. In interviews, say which operations your solution does most often, then pick the structure that makes those cheap.