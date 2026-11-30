function celsiusToFahrenheit(c: number): number {
  return c * 9 / 5 + 32;
}

function fahrenheitToCelsius(f: number): number {
  return (f - 32) * 5 / 9;
}

let direction: string = (prompt("Convert from (c)elsius or (f)ahrenheit? ") ?? "").toLowerCase();

if (direction === "c") {
  let c: number = Number(prompt("Temperature in C: "));
  console.log(c + " C is " + celsiusToFahrenheit(c).toFixed(1) + " F");
} else if (direction === "f") {
  let f: number = Number(prompt("Temperature in F: "));
  console.log(f + " F is " + fahrenheitToCelsius(f).toFixed(1) + " C");
} else {
  console.log("Please enter c or f.");
}

export {};
