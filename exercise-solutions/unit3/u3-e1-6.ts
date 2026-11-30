function banner(text: string, times: number): string {
  let result: string = "";

  for (let i: number = 0; i < times; i++) {
    if (i > 0) {
      result += "-";
    }
    result += text;
  }

  return result;
}

console.log(banner("Go", 3));

export {};
