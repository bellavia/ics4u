import * as fs from "fs";

interface User {
  id: number;
  name: string;
  email: string;
}

let users: User[] = [
  { id: 1, name: "Ada", email: "ada@example.com" },
  { id: 2, name: "Linus", email: "linus@example.com" },
  { id: 3, name: "Grace", email: "grace@example.com" },
];

// Write
fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

// Read
let loaded: User[] = JSON.parse(fs.readFileSync("users.json", "utf-8"));
console.log("Loaded " + loaded.length + " users");

// Add and write back
loaded.push({ id: 4, name: "Alan", email: "alan@example.com" });
fs.writeFileSync("users.json", JSON.stringify(loaded, null, 2));

console.log("Saved " + loaded.length + " users");

export {};
