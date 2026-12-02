
function verify(message, key, signature) {
  function calculateValue(str) {
    let sum = 0;

    for (const char of str) {
      const code = char.charCodeAt(0);

      if (code >= 97 && code <= 122) {
        // Lowercase letters: a = 1, z = 26
        sum += code - 96;
      } else if (code >= 65 && code <= 90) {
        // Uppercase letters: A = 27, Z = 52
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
  verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)
);
// Expected: true
