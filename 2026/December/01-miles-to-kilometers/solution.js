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
