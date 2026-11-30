function reversed(nums: number[]): number[] {
  let result: number[] = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    result.push(nums[i]);
  }
  return result;
}

let original: number[] = [1, 2, 3, 4, 5];
let backwards: number[] = reversed(original);

console.log("Original: ", original);
console.log("Reversed: ", backwards);

export {};
