function getPositiveInteger(message: string): number {
  let n: number = Number(prompt(message));

  while (isNaN(n) || !Number.isInteger(n) || n <= 0) {
    console.log("Please enter a positive whole number.");
    n = Number(prompt(message));
  }

  return n;
}

let times: number = getPositiveInteger("How many times? ");

for (let i: number = 0; i < times; i++) {
  console.log("Hello");
}

export {};
