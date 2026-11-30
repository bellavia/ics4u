import * as fs from "fs";

const lines: string[] = fs.readFileSync("marks.txt", "utf-8").trim().split("\n");

let students: string[][] = [];
for (let line of lines) {
  students.push(line.trim().split(","));
}

let bestName: string = "";
let bestAverage: number = -1;

for (let row of students) {
  let sum: number = 0;
  for (let c = 1; c < row.length; c++) {
    sum += Number(row[c]);
  }
  let average: number = sum / (row.length - 1);

  console.log(row[0] + ": " + average.toFixed(2));

  if (average > bestAverage) {
    bestAverage = average;
    bestName = row[0];
  }
}

console.log("\nHighest average: " + bestName);

export {};
