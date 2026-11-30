let fruits: string[] = ["apple", "banana", "cherry", "mango", "kiwi"];
let fruit: string = (prompt("Enter a fruit: ") ?? "").toLowerCase();
let index: number = fruits.indexOf(fruit);

if (index === -1) {
  console.log(fruit + " is not in the list.");
} else {
  console.log(fruit + " is in the list at position " + (index + 1));
  fruits.splice(index, 1);
  console.log("Remaining fruits: " + fruits.join(", "));
}

export {};
