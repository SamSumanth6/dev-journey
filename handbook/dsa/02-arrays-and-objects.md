# Arrays and Objects: Performance

## How they're stored
- **Array:** ordered list. Items are accessed by a numeric index.
- **Object:** unordered key-value pairs. Items are accessed by key.

Order matters for arrays and doesn't for objects, and that's the core trade-off. Objects aren't meant to be relied on for order. (JavaScript does order integer-like keys first, so don't count on insertion order for anything important.)

## Why arrays have fast index access
Array items sit next to each other in memory. The location of item `i` is calculated directly, so `arr[i]` is the same cost for any array size: O(1).

## Why changes at the start of an array are slow
Every item has an index. Adding or removing at the start changes every other item's index.

```
[a, b, c, d, e]  --shift()-->  [b, c, d, e]
 0  1  2  3  4                  0  1  2  3
```
Every remaining item is re-indexed: O(n). Changes at the end touch nothing else: O(1).

## Object costs
| Operation | Time |
|---|---|
| Insert a key | O(1) |
| Remove a key | O(1) |
| Access by key | O(1) |
| Search for a value | O(n) |
| `hasOwnProperty` | O(1) |
| `Object.keys` / `values` / `entries` | O(n) |

## Array costs
| Operation | Time | Why |
|---|---|---|
| Access `arr[i]` | O(1) | direct position |
| `push` / `pop` | O(1) | end of array, nothing re-indexed |
| `shift` / `unshift` | O(n) | every item re-indexed |
| `splice` (middle) | O(n) | later items move |
| `indexOf` / `includes` / `find` | O(n) | scans the array |
| `concat` / `slice` | O(n) | creates a new array |
| `sort` | O(n log n) | comparison sort |
| `forEach` / `map` / `filter` / `reduce` | O(n) | visit every item |

Methods that return a new array (`map`, `filter`, `slice`, `concat`) also use O(n) extra space.

## Choosing between them
| Need | Use |
|---|---|
| Ordered data | array |
| Access by position | array |
| Add and remove at the end only | array |
| Fast access by name or id | object |
| Counting or grouping by key | object |
| Frequent insert/remove at the start or middle | rethink the structure (an array is slow here) |

## Hidden cost inside a loop
A built-in method called inside a loop multiplies its cost by the loop count.

```javascript
// O(n²): unshift is O(n), called n times
for (const x of arr) result.unshift(x);

// O(n): push is O(1), reverse once at the end
for (const x of arr) result.push(x);
result.reverse();
```

## Interview checklist
1. Name the operations your solution does most, then pick the structure that makes them cheap.
2. Check the cost of every built-in method inside a loop.
3. Use an object when you need to look things up by key, and an array when order matters.
4. State what you give up: arrays are slow at the start and middle, and objects are unordered.