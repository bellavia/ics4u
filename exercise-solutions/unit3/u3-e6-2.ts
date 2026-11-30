let table: number[][] = [];

for (let r = 0; r < 9; r++) {
  table.push([]);
  for (let c = 0; c < 9; c++) {
    table[r].push((r + 1) * (c + 1));
  }
}

for (let r = 0; r < table.length; r++) {
  let line: string = "";
  for (let c = 0; c < table[r].length; c++) {
    line += String(table[r][c]).padStart(3) + " ";
  }
  console.log(line);
}

export {};
