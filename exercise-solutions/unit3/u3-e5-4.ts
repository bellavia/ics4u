// doubled() is safer. It returns a NEW array and leaves the original
// alone, so no other part of the program can be surprised by the
// values changing. doubleAll() mutates the array it is given, which
// can cause hard-to-find bugs if other code is also using that array.

function doubleAll(nums: number[]): void {
  for (let i = 0; i < nums.length; i++) {
    nums[i] = nums[i] * 2;
  }
}

function doubled(nums: number[]): number[] {
  return nums.map((n) => n * 2);
}

let a: number[] = [1, 2, 3];
let b: number[] = [1, 2, 3];

console.log("a before: ", a);
doubleAll(a);
console.log("a after:  ", a);

console.log("b before: ", b);
let c: number[] = doubled(b);
console.log("b after:  ", b);
console.log("c (new):  ", c);

export {};
