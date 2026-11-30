// The original user's address.city DID change as well.
// The spread operator only makes a SHALLOW copy: the top-level
// properties are copied, but "address" (an object) and "hobbies" (an
// array) are shared by both users. Changing copy.address.city changes
// the one address object that both users point to.

interface User {
  name: string;
  address: { street: string; city: string };
  hobbies: string[];
}

let user: User = {
  name: "Ada",
  address: { street: "1 Main St", city: "Hamilton" },
  hobbies: ["piano", "hockey"],
};

let copy: User = { ...user };

copy.name = "Linus";
copy.address.city = "Toronto";

console.log(JSON.stringify(user, null, 2));
console.log(JSON.stringify(copy, null, 2));

// To really separate them, copy the nested object too:
// let copy2: User = { ...user, address: { ...user.address }, hobbies: [...user.hobbies] };

export {};
