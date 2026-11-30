let nums: number[] = [42, 7, 19, 3, 88, 25];

// sort() sorts text by default, so a compare function is needed for numbers.
// Spreading into a new array first keeps the original unchanged.
let ascending: number[] = [...nums].sort((a, b) => a - b);
let descending: number[] = [...nums].sort((a, b) => b - a);

console.log("Smallest to largest: " + ascending.join(", "));
console.log("Largest to smallest: " + descending.join(", "));
console.log("Original: " + nums.join(", "));

export {};
