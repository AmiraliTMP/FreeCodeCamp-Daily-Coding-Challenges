# Challenge #113: Miles to Kilometers

**Source:** [freeCodeCamp – Daily Coding Challenge](https://www.freecodecamp.org/learn/daily-coding-challenge/12-01)

**Challenge Number:** 113

**Date:** December 1, 2026

**Difficulty:** Not specified

**Topics:** Mathematics, Arithmetic Operations, Number Formatting

---

## Problem Description

Given a distance in miles as a number, return the equivalent distance in kilometers.

- The input will always be a non-negative number.
- 1 mile equals 1.60934 kilometers.
- Round the result to two decimal places.
- Remove unnecessary trailing zeros from the rounded result.

## Requirements

1. Accept a non-negative number representing a distance in miles.
2. Multiply the input by `1.60934` to convert miles into kilometers.
3. Round the result to two decimal places.
4. Remove unnecessary trailing zeros from the rounded result.
5. Return the converted distance as a number.

## Test Cases

### JavaScript

| #   | Input                   | Expected Output |
| --- | ----------------------- | --------------- |
| 1   | `convertToKm(1)`        | `1.61`          |
| 2   | `convertToKm(21)`       | `33.8`          |
| 3   | `convertToKm(3.5)`      | `5.63`          |
| 4   | `convertToKm(0)`        | `0`             |
| 5   | `convertToKm(0.621371)` | `1`             |

### Python

| #   | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `convert_to_km(1)`        | `1.61`          |
| 2   | `convert_to_km(21)`       | `33.8`          |
| 3   | `convert_to_km(3.5)`      | `5.63`          |
| 4   | `convert_to_km(0)`        | `0`             |
| 5   | `convert_to_km(0.621371)` | `1`             |

---

## Starter Code

The following starter code was provided by freeCodeCamp.

### JavaScript

```javascript
function convertToKm(miles) {
  return miles;
}
```

See [`starter.js`](./starter.js).

### Python

```python
def convert_to_km(miles):
    return miles
```

See [`starter.py`](./starter.py).

---

## Solutions

### JavaScript

```javascript
function convertToKm(miles) {
  return Number((miles * 1.60934).toFixed(2));
}

// Tests
console.log(convertToKm(1));
// Expected: 1.61

console.log(convertToKm(21));
// Expected: 33.8

console.log(convertToKm(3.5));
// Expected: 5.63

console.log(convertToKm(0));
// Expected: 0

console.log(convertToKm(0.621371));
// Expected: 1
```

See [`solution.js`](./solution.js).

### Python

```python
def convert_to_km(miles):
    return round(miles * 1.60934, 2)


# Tests
print(convert_to_km(1))
# Expected: 1.61

print(convert_to_km(21))
# Expected: 33.8

print(convert_to_km(3.5))
# Expected: 5.63

print(convert_to_km(0))
# Expected: 0

print(convert_to_km(0.621371))
# Expected: 1.0
```

See [`solution.py`](./solution.py).

---

## Solution Explanation

### JavaScript

The JavaScript solution uses multiplication, `toFixed()`, and `Number()`.

1. `miles * 1.60934` converts the input distance from miles to kilometers.
2. `.toFixed(2)` rounds the result to two decimal places and returns a string.
3. `Number()` converts the formatted string back into a number, automatically removing unnecessary trailing zeros.

For example:

```javascript
convertToKm(21);

// 21 * 1.60934 = 33.79614
// toFixed(2) = "33.80"
// Number("33.80") = 33.8
```

### Python

The Python solution uses multiplication and the built-in `round()` function.

1. `miles * 1.60934` converts the input distance from miles to kilometers.
2. `round(value, 2)` rounds the result to two decimal places.
3. Python's numeric representation naturally removes unnecessary trailing zeros when displaying the result.

For example:

```python
convert_to_km(21)

# 21 * 1.60934 = 33.79614
# round(33.79614, 2) = 33.8
```

**Note:** Python may display `1.0` instead of `1`, but both are numerically equivalent.

---

## Complexity Analysis

Both implementations perform a fixed number of arithmetic and conversion operations.

| Language   | Time Complexity | Auxiliary Space Complexity |
| ---------- | --------------- | -------------------------- |
| JavaScript | O(1)            | O(1)                       |
| Python     | O(1)            | O(1)                       |

**Explanation:**

- **Time Complexity:** Each solution performs a constant number of operations, regardless of the input value.
- **Space Complexity:** Both solutions use a constant amount of additional space.

---

## What I Learned

- How to convert distances using a mathematical conversion factor.
- How to perform multiplication and floating-point arithmetic.
- How to round numbers to a specified number of decimal places.
- How JavaScript's `toFixed()` method works.
- How to convert formatted strings back into numbers using `Number()`.
- How Python's built-in `round()` function works.
- The difference between numerical values and their displayed representations.

---

## Status

- [x] JavaScript solution completed
- [x] Python solution completed
- [x] Tested against all provided examples
- [x] Complexity analyzed
- [x] Solution explanations documented

---

**Part of:** [freeCodeCamp Daily Coding Challenges](../../../../README.md)
