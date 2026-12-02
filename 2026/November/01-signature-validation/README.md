# Signature Validation

**Source:** [freeCodeCamp – Daily Coding Challenge](https://www.freecodecamp.org/learn/daily-coding-challenge/11-01)

**Challenge Number:** Not specified

**Date:** November 1, 2026

**Difficulty:** Not specified

**Topics:** Strings, Character Encoding, ASCII Values, Conditional Logic

---

## Problem Description

Given a message string, a secret key string, and a signature number, determine if the signature is valid using this encoding method:

Letters in the message and secret key have these values:

- `a` to `z` have values 1 to 26 respectively.
- `A` to `Z` have values 27 to 52 respectively.
- All other characters have no value.

Compute the signature by taking the sum of the message plus the sum of the secret key.

For example, given the message `"foo"` and the secret key `"bar"`, the signature would be `57`:

```text
f (6) + o (15) + o (15) = 36

b (2) + a (1) + r (18) = 21

36 + 21 = 57
```

Check if the computed signature matches the provided signature.

## Requirements

1. Accept a message string, a secret key string, and a signature number.
2. Assign values from 1 to 26 to lowercase letters (`a-z`).
3. Assign values from 27 to 52 to uppercase letters (`A-Z`).
4. Ignore all characters that are not English letters.
5. Calculate the sum of all character values in the message.
6. Calculate the sum of all character values in the secret key.
7. Add both sums together.
8. Compare the calculated value with the provided signature.
9. Return `true` or `false` depending on whether the signature is valid.

## Character Value Reference

| Character              | Value |
| ---------------------- | ----: |
| `a`                    |     1 |
| `b`                    |     2 |
| `f`                    |     6 |
| `z`                    |    26 |
| `A`                    |    27 |
| `B`                    |    28 |
| `R`                    |    44 |
| `Z`                    |    52 |
| Spaces and punctuation |     0 |

## Test Cases

### JavaScript

| #   | Input                                                                     | Expected Output |
| --- | ------------------------------------------------------------------------- | --------------- |
| 1   | `verify("foo", "bar", 57)`                                                | `true`          |
| 2   | `verify("foo", "bar", 54)`                                                | `false`         |
| 3   | `verify("freeCodeCamp", "Rocks", 238)`                                    | `true`          |
| 4   | `verify("Is this valid?", "No", 210)`                                     | `false`         |
| 5   | `verify("Is this valid?", "Yes", 233)`                                    | `true`          |
| 6   | `verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)` | `true`          |

### Python

| #   | Input                                                                     | Expected Output |
| --- | ------------------------------------------------------------------------- | --------------- |
| 1   | `verify("foo", "bar", 57)`                                                | `True`          |
| 2   | `verify("foo", "bar", 54)`                                                | `False`         |
| 3   | `verify("freeCodeCamp", "Rocks", 238)`                                    | `True`          |
| 4   | `verify("Is this valid?", "No", 210)`                                     | `False`         |
| 5   | `verify("Is this valid?", "Yes", 233)`                                    | `True`          |
| 6   | `verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)` | `True`          |

---

## Starter Code

The following starter code was provided by freeCodeCamp.

### JavaScript

```javascript
function verify(message, key, signature) {
  return message;
}
```

See [`starter.js`](./starter.js).

### Python

```python
def verify(message, key, signature):
    return message
```

See [`starter.py`](./starter.py).

---

## Solutions

### JavaScript

```javascript
function verify(message, key, signature) {
  function calculateValue(str) {
    let sum = 0;

    for (const char of str) {
      const code = char.charCodeAt(0);

      if (code >= 97 && code <= 122) {
        sum += code - 96;
      } else if (code >= 65 && code <= 90) {
        sum += code - 38;
      }
    }

    return sum;
  }

  return calculateValue(message) + calculateValue(key) === signature;
}

// Tests
console.log(verify("foo", "bar", 57));
// Expected: true

console.log(verify("foo", "bar", 54));
// Expected: false

console.log(verify("freeCodeCamp", "Rocks", 238));
// Expected: true

console.log(verify("Is this valid?", "No", 210));
// Expected: false

console.log(verify("Is this valid?", "Yes", 233));
// Expected: true

console.log(
  verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514),
);
// Expected: true
```

See [`solution.js`](./solution.js).

### Python

```python
def verify(message, key, signature):
    def calculate_value(string):
        total = 0

        for char in string:
            code = ord(char)

            if 97 <= code <= 122:
                total += code - 96
            elif 65 <= code <= 90:
                total += code - 38

        return total

    return calculate_value(message) + calculate_value(key) == signature


# Tests
print(verify("foo", "bar", 57))
# Expected: True

print(verify("foo", "bar", 54))
# Expected: False

print(verify("freeCodeCamp", "Rocks", 238))
# Expected: True

print(verify("Is this valid?", "No", 210))
# Expected: False

print(verify("Is this valid?", "Yes", 233))
# Expected: True

print(
    verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)
)
# Expected: True
```

See [`solution.py`](./solution.py).

---

## Solution Explanation

### JavaScript

The JavaScript implementation uses `charCodeAt()` to retrieve the ASCII value of each character.

A nested helper function called `calculateValue()` processes a string and calculates the total numerical value of its letters.

**Character conversion:**

- Lowercase letters: `code - 96`
- Uppercase letters: `code - 38`
- Other characters: ignored.

The `for...of` loop iterates through each character, while conditional statements determine its numerical value.

Finally, the function calculates the combined sum of the message and secret key and compares it with the provided signature using the strict equality operator (`===`).

### Python

The Python implementation follows the same approach using `ord()`.

A nested helper function called `calculate_value()` calculates the numerical value of a string.

**Character conversion:**

- Lowercase letters: `ord(char) - 96`
- Uppercase letters: `ord(char) - 38`
- Other characters: ignored.

The `for` loop iterates through each character, and conditional statements determine its value.

Finally, both calculated sums are added together and compared with the provided signature.

The function returns a Boolean value (`True` or `False`).

---

## Complexity Analysis

Let:

- `m` represent the length of the message.
- `n` represent the length of the secret key.

| Language   | Time Complexity | Auxiliary Space Complexity |
| ---------- | --------------- | -------------------------- |
| JavaScript | O(m + n)        | O(1)                       |
| Python     | O(m + n)        | O(1)                       |

**Explanation:**

- **Time Complexity:** Each character in the message and secret key is processed exactly once.
- **Space Complexity:** Both implementations use a constant amount of additional space for the running sums and character values.

---

## What I Learned

- How to convert characters into numerical values using ASCII codes.
- How to use JavaScript's `charCodeAt()` method.
- How to use Python's `ord()` function.
- How to distinguish between uppercase and lowercase letters using character codes.
- How to ignore unwanted characters during string processing.
- How to use nested helper functions to avoid repeating logic.
- How to compare calculated values and return Boolean results.
- How to implement the same algorithm in two different programming languages.

---

## Status

- [x] JavaScript solution completed
- [x] Python solution completed
- [x] Tested against all provided examples
- [x] Complexity analyzed
- [x] Solution explanations documented

---

**Part of:** [freeCodeCamp Daily Coding Challenges](../../../../README.md)
