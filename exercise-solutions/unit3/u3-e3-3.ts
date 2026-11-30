let data: number[] = [14, 9, 31, 2, 27, 18, 5, 22];
let largestIndex: number = 0;
let smallestIndex: number = 0;

for (let i: number = 1; i < data.length; i++) {
  if (data[i] > data[largestIndex]) {
    largestIndex = i;
  }
  if (data[i] < data[smallestIndex]) {
    smallestIndex = i;
  }
}

console.log("Largest: " + data[largestIndex] + " at index " + largestIndex);
console.log("Smallest: " + data[smallestIndex] + " at index " + smallestIndex);

export {};
