function isPrime(n: number): boolean {
  if (n < 2) {
    return false;
  }

  for (let d: number = 2; d <= Math.sqrt(n); d++) {
    if (n % d === 0) {
      return false;
    }
  }

  return true;
}

for (let n: number = 1; n <= 50; n++) {
  if (isPrime(n)) {
    console.log(n);
  }
}

export {};
