let data: number[] = [14, 9, 31, 2, 27, 18, 5, 22];
let total: number = 0;

for (let i: number = 0; i < data.length; i++) {
  total += data[i];
}

let average: number = total / data.length;
let above: number[] = [];

for (let i: number = 0; i < data.length; i++) {
  if (data[i] > average) {
    above.push(data[i]);
  }
}

console.log("Average: " + average);
console.log(above.length + " elements are above average:");

for (let i: number = 0; i < above.length; i++) {
  console.log(above[i]);
}

export {};
