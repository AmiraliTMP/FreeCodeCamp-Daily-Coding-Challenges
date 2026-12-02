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
