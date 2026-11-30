const ROWS: number = 4;
const COLS: number = 5;

let chart: string[][] = [];
for (let r = 0; r < ROWS; r++) {
  chart.push([]);
  for (let c = 0; c < COLS; c++) {
    chart[r].push("O");
  }
}

let reserved: number = 0;
let running: boolean = true;

while (running) {
  console.log("\n  1 2 3 4 5");
  for (let r = 0; r < ROWS; r++) {
    console.log((r + 1) + " " + chart[r].join(" "));
  }

  let row: number = Number(prompt("\nRow to reserve (0 to quit): "));

  if (row === 0) {
    running = false;
  } else {
    let col: number = Number(prompt("Column: "));

    if (isNaN(row) || isNaN(col) || row < 1 || row > ROWS || col < 1 || col > COLS) {
      console.log("That seat is not on the chart!");
    } else if (chart[row - 1][col - 1] === "X") {
      console.log("That seat is already taken!");
    } else {
      chart[row - 1][col - 1] = "X";
      reserved++;
    }
  }
}

console.log("\nSeats reserved: " + reserved);
console.log("Seats open: " + (ROWS * COLS - reserved));

export {};
