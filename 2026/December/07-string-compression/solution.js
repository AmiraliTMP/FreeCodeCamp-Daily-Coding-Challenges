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
// "yes(3) please"

console.log(compressString("I have have have apples"));
// "I have(3) apples"

console.log(compressString("one one three and to the the the the"));
// "one(2) three and to the(4)"

console.log(
  compressString("route route route route route route tee tee tee tee tee tee"),
);
// "route(6) tee(6)"
