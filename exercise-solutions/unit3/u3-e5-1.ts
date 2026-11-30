function total(nums: number[]): number {
  let sum: number = 0;
  for (let n of nums) {
    sum += n;
  }
  return sum;
}

function largest(nums: number[]): number {
  let max: number = nums[0];
  for (let n of nums) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}

function smallest(nums: number[]): number {
  let min: number = nums[0];
  for (let n of nums) {
    if (n < min) {
      min = n;
    }
  }
  return min;
}

let data: number[] = [14, 9, 31, 2, 27, 18];

console.log("Total: " + total(data));
console.log("Largest: " + largest(data));
console.log("Smallest: " + smallest(data));

export {};
