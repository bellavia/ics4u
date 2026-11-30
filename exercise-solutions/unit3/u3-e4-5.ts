let word: string = (prompt("Enter a word: ") ?? "").toLowerCase();
let reversed: string = word.split("").reverse().join("");

if (word === reversed) {
  console.log(word + " is a palindrome.");
} else {
  console.log(word + " is not a palindrome.");
}

export {};
