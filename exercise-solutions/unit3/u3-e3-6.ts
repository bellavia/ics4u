let numbers: number[] = [];
let x: number = Number(prompt("Enter a number (-1 to stop): "));

while (x !== -1) {
  numbers.push(x);
  x = Number(prompt("Enter a number (-1 to stop): "));
}

console.log("\nYou entered " + numbers.length + " numbers");

let line: string = "";
for (let i: number = 0; i < numbers.length; i++) {
  if (i > 0) {
    line += ", ";
  }
  line += numbers[i];
}
console.log(line);

console.log("Numbers larger than the one before them:");
for (let i: number = 1; i < numbers.length; i++) {
  if (numbers[i] > numbers[i - 1]) {
    console.log(numbers[i]);
  }
}

export {};
