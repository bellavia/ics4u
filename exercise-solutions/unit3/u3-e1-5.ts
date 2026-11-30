function largerOf(a: number, b: number): number {
  return a > b ? a : b;
}

function largestOfThree(a: number, b: number, c: number): number {
  return largerOf(largerOf(a, b), c);
}

console.log(largerOf(3, 9));
console.log(largestOfThree(4, 17, 8));
console.log(largestOfThree(-5, -2, -9));

export {};
