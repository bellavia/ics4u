let names: string[] = [];

for (let i: number = 1; i <= 5; i++) {
  names.push(prompt("Name " + i + ": ") ?? "");
}

console.log("");
for (let i: number = names.length - 1; i >= 0; i--) {
  console.log(names[i]);
}

export {};
