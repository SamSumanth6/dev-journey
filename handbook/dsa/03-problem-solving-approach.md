# Problem Solving Approach

## Why a framework
Starting to code immediately leads to misread problems and rewrites. A fixed process gives you a next step when you're stuck, and shows an interviewer how you think.

## The five steps
1. Understand the problem
2. Explore concrete examples
3. Break it down
4. Solve or simplify
5. Look back and refactor

## 1. Understand the problem
Ask before writing anything:
- Can I restate the problem in my own words?
- What are the inputs? What types? Can they be empty or invalid?
- What are the outputs?
- Is there enough information in the inputs to produce the output?
- How should I label the important pieces of data?
- Do case, spaces and punctuation matter?

## 2. Explore concrete examples
Write 3 or more examples with exact expected outputs:
- A simple example
- A more complex example
- **Edge cases:** empty input, a single item, duplicates, invalid input
- Examples become your test cases later

## 3. Break it down
Write the steps in plain English or comments before any real code.
```javascript
// 1. make an object for the counts
// 2. loop over each character
// 3.   increase its count (or set it to 1)
// 4. return the object
```
Each comment becomes one or two lines of code.

## 4. Solve or simplify
Solve the problem. If you can't, **solve a simpler version**:
- Ignore the part that's blocking you
- Solve the rest
- Add the hard part back

## 5. Look back and refactor
- Does it pass all the examples?
- Can I derive the result differently?
- Can I understand it at a glance?
- Can I reuse the result or method elsewhere?
- Can I improve time and space complexity?
- How have other people solved it?

## Worked example: character count
```javascript
function charCount(str) {
  const counts = {};
  for (const char of str) {
    counts[char] = (counts[char] || 0) + 1;
  }
  return counts;
}

charCount("hello"); // { h: 1, e: 1, l: 2, o: 1 }
charCount("");      // {}
```
- Time: O(n), one pass over the string
- Space: O(k), where k is the number of distinct characters
- Object lookups and inserts are O(1), so counting with an object is fast

## Interview checklist
1. Restate the problem and confirm the inputs and outputs
2. Give examples, including an edge case, before coding
3. Describe the plan, then code it
4. If stuck, simplify, and talk through your thinking
5. State time and space complexity
6. Then ask whether you can do it better