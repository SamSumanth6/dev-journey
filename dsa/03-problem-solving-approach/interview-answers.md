# Problem Solving Approach: Interview Questions and Answers

## Q1. Why use a framework instead of coding straight away? Name the steps in order.
**Answer:** Jumping into code leads to half-understood problems, rewrites and dead ends. A fixed process gives you something to do when you're stuck, and in interviews it shows how you think, not just what you remember.

The steps:
1. Understand the problem
2. Explore concrete examples
3. Break it down
4. Solve or simplify
5. Look back and refactor

## Q2. Step 1: what questions do you ask for "take a string and return the count of each character"?
**Answer:**
- Can I restate the problem in my own words?
- What are the inputs? (a string; can it be empty, or not a string at all?)
- What are the outputs? (an object mapping each character to its count)
- Can the output be determined from the inputs? (yes, there is enough information)
- Is `A` the same as `a`? (case sensitivity)
- Do spaces, punctuation and numbers count?
- What should an empty string return? (an empty object)
- How should I label the important pieces? (the string, each character, the count)

## Q3. Step 2: three examples with outputs, including an edge case. Why before code?
**Answer:**
```
"aaaa"   → { a: 4 }
"hello"  → { h: 1, e: 1, l: 2, o: 1 }
""       → {}                       (edge case: empty input)
"Hi hi!" → depends on the rules for case, spaces and punctuation
```
Examples come first because they:
- Check that you understood the problem. If you can't write the expected output, you don't understand it yet
- Give you test cases to run once the code exists
- Reveal edge cases early: empty input, invalid input, huge input, unexpected characters

## Q4. Step 3: break it down. What is it for?
**Answer:**
```javascript
// 1. make an object to hold the counts
// 2. loop over each character in the string
// 3.   if the character is already a key, add 1 to its count
// 4.   otherwise, add it as a key with the value 1
// 5. return the object
```
Writing the steps first means each piece of code has a purpose, and you can spot a wrong plan before it costs you time. In an interview it also lets the interviewer see your thinking and correct you early.

## Q5. You're stuck halfway. What can you do?
**Answer:**
- **Solve a simpler version of the problem.** Ignore the hard part, solve the rest, then add the hard part back. For example, count only lowercase letters first, then handle punctuation.
- **Go back to your examples.** Trace one by hand and find the step where your plan breaks.
- **Debug:** print values with `console.log`, or use the debugger, to find where reality differs from your plan.
- Say aloud what you're stuck on. Interviewers will usually give a hint.

## Q6. Step 5: what do you ask after you have a working solution?
**Answer:**
- Can I check the result? Do the tests pass?
- Can I derive the result differently?
- Can I understand it at a glance?
- Can I use the result or the method for another problem?
- Can I improve the performance (time and space)?
- Can I think of other ways to refactor it?
- How have other people solved this?

## Q7. Time complexity, and the fix?
```javascript
function f(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) result.unshift(arr[i]);
  return result;
}
```
**Answer:** **O(n²).** The loop runs n times and each `unshift` is O(n). Fix: `push` inside the loop and call `result.reverse()` once at the end, which gives O(n).