# Challenge #114: Camel to Snake

**Source:** [freeCodeCamp – Daily Coding Challenge](https://www.freecodecamp.org/learn/daily-coding-challenge/12-02)

**Challenge Number:** 114

**Date:** December 2, 2026

**Difficulty:** Not specified

**Topics:** Strings, String Manipulation, Regular Expressions

---

## Problem Description

Given a string in camel case, return the snake case version of the string using the following rules:

- The input string will contain only letters (`A-Z` and `a-z`) and will always start with a lowercase letter.
- Every uppercase letter in the camel case string starts a new word.
- Convert all letters to lowercase.
- Separate words with an underscore (`_`).

## Requirements

1. Accept a camel case string as input.
2. Identify every uppercase letter in the string.
3. Insert an underscore (`_`) before every uppercase letter.
4. Convert all letters to lowercase.
5. Return the resulting snake case string.

## Test Cases

### JavaScript

| #   | Input                                    | Expected Output                   |
| --- | ---------------------------------------- | --------------------------------- |
| 1   | `toSnake("helloWorld")`                  | `"hello_world"`                   |
| 2   | `toSnake("myVariableName")`              | `"my_variable_name"`              |
| 3   | `toSnake("freecodecampDailyChallenges")` | `"freecodecamp_daily_challenges"` |

### Python

| #   | Input                                     | Expected Output                   |
| --- | ----------------------------------------- | --------------------------------- |
| 1   | `to_snake("helloWorld")`                  | `"hello_world"`                   |
| 2   | `to_snake("myVariableName")`              | `"my_variable_name"`              |
| 3   | `to_snake("freecodecampDailyChallenges")` | `"freecodecamp_daily_challenges"` |

---

## Starter Code

The following starter code was provided by freeCodeCamp.

### JavaScript

```javascript
function toSnake(camel) {
  return camel;
}
```

See [`starter.js`](./starter.js).

### Python

```python
def to_snake(camel):
    return camel
```

See [`starter.py`](./starter.py).

---

## Solutions

### JavaScript

```javascript
function toSnake(camel) {
  return camel.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

// Tests
console.log(toSnake("helloWorld"));
// Expected: hello_world

console.log(toSnake("myVariableName"));
// Expected: my_variable_name

console.log(toSnake("freecodecampDailyChallenges"));
// Expected: freecodecamp_daily_challenges
```

See [`solution.js`](./solution.js).

### Python

```python
import re


def to_snake(camel):
    return re.sub(
        r"[A-Z]",
        lambda letter: "_" + letter.group().lower(),
        camel
    )


# Tests
print(to_snake("helloWorld"))
# Expected: hello_world

print(to_snake("myVariableName"))
# Expected: my_variable_name

print(to_snake("freecodecampDailyChallenges"))
# Expected: freecodecamp_daily_challenges
```

See [`solution.py`](./solution.py).

---

## Solution Explanation

### JavaScript

The JavaScript solution uses the built-in `replace()` method with a regular expression.

- `[A-Z]` matches every uppercase English letter.
- `g` enables global matching, allowing all uppercase letters to be replaced.
- The arrow function adds an underscore before each matched letter and converts it to lowercase using `toLowerCase()`.

### Python

The Python solution uses the `re.sub()` function from the `re` module.

- `re.sub()` searches for matches and replaces them.
- `[A-Z]` identifies uppercase English letters.
- `lambda` provides a function to process each match.
- `letter.group()` retrieves the matched character.
- `lower()` converts the character to lowercase.

Both approaches follow the same logic and produce identical results.

---

## Complexity Analysis

Let `n` represent the length of the input string.

| Language   | Time Complexity | Auxiliary Space Complexity |
| ---------- | --------------- | -------------------------- |
| JavaScript | O(n)            | O(n)                       |
| Python     | O(n)            | O(n)                       |

**Explanation:**

- **Time Complexity:** Both solutions process the input string in linear time.
- **Space Complexity:** A new string is constructed to store the converted result, requiring linear additional space.

---

## What I Learned

- How to convert camelCase strings into snake_case.
- How to identify uppercase letters using regular expressions.
- How to use JavaScript's `replace()` method with a callback function.
- How to use Python's `re.sub()` function.
- How to use arrow functions in JavaScript and lambda expressions in Python.
- How to perform string manipulation in two different programming languages.

---

## Status

- [x] JavaScript solution completed
- [x] Python solution completed
- [x] Tested against all provided examples
- [x] Complexity analyzed
- [x] Solution explanations documented

---

**Part of:** [freeCodeCamp Daily Coding Challenges](../../../../README.md)
