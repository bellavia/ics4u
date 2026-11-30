let numbers: number[] = [12, 7, 25, 3, 18];
let sum: number = 0;

for (let i: number = 0; i < numbers.length; i++) {
  console.log("Index " + i + ": " + numbers[i]);
  sum += numbers[i];
}

console.log("Sum: " + sum);
console.log("Average: " + sum / numbers.length);

export {};
