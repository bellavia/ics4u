function countAbove(nums: number[], limit: number): number {
  let count: number = 0;
  for (let n of nums) {
    if (n > limit) {
      count++;
    }
  }
  return count;
}

console.log(countAbove([5, 12, 8, 20, 15], 10));

export {};
