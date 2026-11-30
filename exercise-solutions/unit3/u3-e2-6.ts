function gcd(a: number, b: number): number {
  while (b !== 0) {
    let temp: number = b;
    b = a % b;
    a = temp;
  }
  return a;
}

console.log(gcd(48, 18));
console.log(gcd(17, 5));

export {};
