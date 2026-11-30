let todo: string[] = ["email", "lunch", "meeting"];

todo.push("call");
console.log(todo);

todo.unshift("coffee");
console.log(todo);

todo.shift();
console.log(todo);

todo.pop();
console.log(todo);

// start at index 2 (just before "meeting"), delete 0 elements, insert 2
todo.splice(2, 0, "gym", "nap");
console.log(todo);

export {};
