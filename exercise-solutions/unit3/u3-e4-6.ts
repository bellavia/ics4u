let line: string = prompt("Enter numbers separated by spaces: ") ?? "";
let parts: string[] = line.split(" ");
let nums: number[] = [];

for (let i: number = 0; i < parts.length; i++) {
  nums.push(Number(parts[i]));
}

nums.sort((a, b) => a - b);

let middle: number = Math.floor(nums.length / 2);
let median: number = 0;

if (nums.length % 2 === 1) {
  median = nums[middle];
} else {
  median = (nums[middle - 1] + nums[middle]) / 2;
}

console.log("Median: " + median);

export {};
