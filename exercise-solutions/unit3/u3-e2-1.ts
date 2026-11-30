// Prediction:
// 2
// 11
// 1
//
// The real output matches. f() has its OWN local variable a (2) that hides
// the global a. g(a) receives a COPY of the global a (1), adds 10 to the
// copy and prints 11, and the global a is not changed, so the last line
// prints 1.
let a: number = 1;

function f(): void {
  let a: number = 2;
  console.log(a);
}

function g(a: number): void {
  a = a + 10;
  console.log(a);
}

f();
g(a);
console.log(a);

export {};
