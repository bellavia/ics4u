function average(a: number, b: number): number {
  return (a + b) / 2;
}

let x: number = Number(prompt("Enter the first number: "));
let y: number = Number(prompt("Enter the second number: "));

console.log("The average is " + average(x, y).toFixed(2));

export {};
