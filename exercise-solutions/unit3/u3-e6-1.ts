let grid: number[][] = [
  [8, 1, 6],
  [3, 5, 7],
  [4, 9, 2],
];

for (let r = 0; r < grid.length; r++) {
  let line: string = "";
  for (let c = 0; c < grid[r].length; c++) {
    line += grid[r][c] + " ";
  }
  console.log(line.trim());
}

for (let r = 0; r < grid.length; r++) {
  let sum: number = 0;
  for (let c = 0; c < grid[r].length; c++) {
    sum += grid[r][c];
  }
  console.log("Row " + r + " total: " + sum);
}

for (let c = 0; c < grid[0].length; c++) {
  let sum: number = 0;
  for (let r = 0; r < grid.length; r++) {
    sum += grid[r][c];
  }
  console.log("Column " + c + " total: " + sum);
}

export {};
