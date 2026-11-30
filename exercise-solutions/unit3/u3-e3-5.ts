let numbers: number[] = [];

for (let i: number = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100) + 1);
}

console.log("All numbers: " + numbers);

let evens: number[] = [];
let evenSum: number = 0;

for (let i: number = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evens.push(numbers[i]);
    evenSum += numbers[i];
  }
}

console.log("Even numbers: " + evens);
console.log("Sum of the even numbers: " + evenSum);

export {};
