function isEven(n: number): boolean {
  return n % 2 === 0;
}

let n: number = Number(prompt("Enter a whole number: "));

if (isEven(n)) {
  console.log(n + " is even.");
} else {
  console.log(n + " is odd.");
}

export {};
