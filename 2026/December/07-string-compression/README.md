# Challenge: String Compression

**Source:** [freeCodeCamp – Daily Coding Challenge](https://www.freecodecamp.org/learn/daily-coding-challenge/12-07)

**Challenge Number:** Not specified

**Date:** December 7, 2026

**Difficulty:** Not specified

**Topics:** Strings, String Manipulation, Arrays, Iteration

---

## Problem Description

Given a string `sentence`, return a compressed version of the sentence where consecutive duplicate words are replaced by the word followed by the number of times it repeats in parentheses.

For example, given `"yes yes yes please"`, return `"yes(3) please"`.

## Requirements

1. Accept a sentence containing words separated by single spaces.
2. Identify consecutive duplicate words.
3. Count how many times each consecutive word repeats.
4. Append the repetition count in parentheses when a word appears more than once consecutively.
5. Keep words that appear only once unchanged.
6. Preserve the original order of the words.
7. Return the compressed sentence with words separated by single spaces.

## Test Cases

### JavaScript

| #   | Input                                                                           | Expected Output                |
| --- | ------------------------------------------------------------------------------- | ------------------------------ |
| 1   | `compressString("yes yes yes please")`                                          | `"yes(3) please"`              |
| 2   | `compressString("I have have have apples")`                                     | `"I have(3) apples"`           |
| 3   | `compressString("one one three and to the the the the")`                        | `"one(2) three and to the(4)"` |
| 4   | `compressString("route route route route route route tee tee tee tee tee tee")` | `"route(6) tee(6)"`            |

### Python

| #   | Input                                                                            | Expected Output                |
| --- | -------------------------------------------------------------------------------- | ------------------------------ |
| 1   | `compress_string("yes yes yes please")`                                          | `"yes(3) please"`              |
| 2   | `compress_string("I have have have apples")`                                     | `"I have(3) apples"`           |
| 3   | `compress_string("one one three and to the the the the")`                        | `"one(2) three and to the(4)"` |
| 4   | `compress_string("route route route route route route tee tee tee tee tee tee")` | `"route(6) tee(6)"`            |

---

## Starter Code

The following starter code was provided by freeCodeCamp.

### JavaScript

```javascript
function compressString(sentence) {
  return sentence;
}
```

See [`starter.js`](./starter.js).

### Python

```python
def compress_string(sentence):
    return sentence
```

See [`starter.py`](./starter.py).

---

## Solutions

### JavaScript

```javascript
function compressString(sentence) {
  const words = sentence.split(" ");
  const result = [];

  let currentWord = words[0];
  let count = 1;

  for (let i = 1; i < words.length; i++) {
    if (words[i] === currentWord) {
      count++;
    } else {
      result.push(count > 1 ? `${currentWord}(${count})` : currentWord);

      currentWord = words[i];
      count = 1;
    }
  }

  result.push(count > 1 ? `${currentWord}(${count})` : currentWord);

  return result.join(" ");
}

// Tests
console.log(compressString("yes yes yes please"));
// Expected: yes(3) please

console.log(compressString("I have have have apples"));
// Expected: I have(3) apples

console.log(compressString("one one three and to the the the the"));
// Expected: one(2) three and to the(4)

console.log(
  compressString("route route route route route route tee tee tee tee tee tee"),
);
// Expected: route(6) tee(6)
```

See [`solution.js`](./solution.js).

### Python

```python
def compress_string(sentence):
    words = sentence.split(" ")
    result = []

    current_word = words[0]
    count = 1

    for word in words[1:]:
        if word == current_word:
            count += 1
        else:
            result.append(
                f"{current_word}({count})" if count > 1 else current_word
            )

            current_word = word
            count = 1

    result.append(
        f"{current_word}({count})" if count > 1 else current_word
    )

    return " ".join(result)


# Tests
print(compress_string("yes yes yes please"))
# Expected: yes(3) please

print(compress_string("I have have have apples"))
# Expected: I have(3) apples

print(compress_string("one one three and to the the the the"))
# Expected: one(2) three and to the(4)

print(compress_string("route route route route route route tee tee tee tee tee tee"))
# Expected: route(6) tee(6)
```

See [`solution.py`](./solution.py).

---

## Solution Explanation

### JavaScript

The JavaScript solution uses the `split()`, `push()`, and `join()` methods along with a `for` loop.

- `split(" ")` converts the sentence into an array of individual words.
- `result` stores the compressed words.
- `currentWord` keeps track of the word currently being counted.
- `count` tracks how many times the current word appears consecutively.
- The `for` loop iterates through the words, starting from the second word.
- If the current word matches the previous word, `count` is incremented.
- When a different word is encountered, the previous word and its count are added to the result.
- A conditional (ternary) operator determines whether to append the repetition count.
- After the loop, the final word group is added to the result.
- `join(" ")` combines the compressed words into a single string.

### Python

The Python solution follows the same approach using Python's built-in string and list methods.

- `split(" ")` separates the sentence into a list of words.
- `result` stores the compressed words.
- `current_word` keeps track of the word currently being counted.
- `count` tracks consecutive repetitions.
- The `for` loop iterates through the remaining words using `words[1:]`.
- If a word matches `current_word`, the counter is incremented.
- When a different word is encountered, the previous word group is appended to the result.
- A conditional expression determines whether to include the repetition count.
- After the loop, the final word group is appended.
- `" ".join(result)` combines the words into the final compressed sentence.

Both approaches process consecutive groups of identical words while preserving their original order.

---

## Complexity Analysis

Let `n` represent the length of the input sentence.

| Language   | Time Complexity | Auxiliary Space Complexity |
| ---------- | --------------- | -------------------------- |
| JavaScript | O(n)            | O(n)                       |
| Python     | O(n)            | O(n)                       |

**Explanation:**

- **Time Complexity:** Both solutions process each word once. Splitting the sentence, iterating through the words, and joining the result all take linear time.
- **Space Complexity:** The word collection and result array/list require additional space proportional to the input size.

---

## What I Learned

- How to identify and group consecutive duplicate words.
- How to use a counter to track consecutive repetitions.
- How to manipulate strings using `split()` and `join()`.
- How to use arrays and lists to construct a new string.
- How to use conditional (ternary) operators in JavaScript.
- How to use conditional expressions in Python.
- Why the final group must be processed after the iteration loop.
- How to solve the same string manipulation problem in JavaScript and Python.

---

## Status

- [x] JavaScript solution completed
- [x] Python solution completed
- [x] Tested against all provided examples
- [x] Complexity analyzed
- [x] Solution explanations documented

---

**Part of:** [freeCodeCamp Daily Coding Challenges](../../../../README.md)
