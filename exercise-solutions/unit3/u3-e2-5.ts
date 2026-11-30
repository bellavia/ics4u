function letterGrade(mark: number): string {
  if (mark >= 80) {
    return "A";
  } else if (mark >= 70) {
    return "B";
  } else if (mark >= 60) {
    return "C";
  } else if (mark >= 50) {
    return "D";
  }
  return "F";
}

function isPassing(mark: number): boolean {
  return letterGrade(mark) !== "F";
}

let mark: number = Number(prompt("Enter a mark: "));

console.log("Letter grade: " + letterGrade(mark));
console.log(isPassing(mark) ? "You passed." : "You did not pass.");

export {};
