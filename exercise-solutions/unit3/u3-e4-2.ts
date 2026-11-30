let sentence: string = prompt("Enter a sentence: ") ?? "";
let words: string[] = sentence.split(" ");

console.log("Words: " + words.length);
console.log("First: " + words[0] + ", Last: " + words[words.length - 1]);
console.log("Reversed: " + [...words].reverse().join(" "));

export {};
