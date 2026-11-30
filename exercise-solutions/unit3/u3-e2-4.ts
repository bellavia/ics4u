function repeatChar(char: string, times: number = 10): string {
  let result: string = "";

  for (let i: number = 0; i < times; i++) {
    result += char;
  }

  return result;
}

console.log(repeatChar("*"));
console.log(repeatChar("-", 4));

export {};
