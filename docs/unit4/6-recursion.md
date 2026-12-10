# Lesson 6: Recursion

**Previous:** [← Exercise 5: Analysing Algorithms](5-exercise-analysing-algorithms.md)

So far every repeated task has used a **loop**. There is another way to
repeat: a function can **call itself**. This is called **recursion**,
and it gives us a natural way to solve problems that are made of smaller
copies of themselves.

## A Function That Calls Itself

Here is a countdown, first with a loop, then with recursion:

```typescript
function countdownLoop(n: number): void {
  for (let i: number = n; i >= 1; i--) {
    console.log(i);
  }
  console.log("Liftoff!");
}

function countdown(n: number): void {
  if (n === 0) {
    console.log("Liftoff!");
  } else {
    console.log(n);
    countdown(n - 1);
  }
}

countdownLoop(3);
countdown(3);
```

**Sample input & output:**
```
3
2
1
Liftoff!
3
2
1
Liftoff!
```

Every recursive function needs two parts:

1. A **base case**: a situation simple enough to answer **directly**,
   without calling itself. This is what **stops** the recursion. (Above:
   `n === 0`.)
2. A **recursive case**: the function calls itself with a **smaller or
   simpler** problem, moving it closer to the base case. (Above:
   `countdown(n - 1)`.)

## Factorial

The factorial of *n* (written *n*!) is 1 × 2 × ... × *n*. Notice that it
is made of a smaller factorial: 5! = 5 × 4!, and 4! = 4 × 3!, and so on,
down to 1! = 1 (and, by definition, 0! = 1).

```typescript
function factorial(n: number): number {
  if (n <= 1) {
    return 1;                      // base case
  }
  return n * factorial(n - 1);     // recursive case
}

console.log(factorial(5));
console.log(factorial(10));
```

**Sample input & output:**
```
120
3628800
```

## How It Works: The Call Stack

Each call to a function gets its own **local variables**, and the
computer keeps track of the unfinished calls on the **call stack**. For
`factorial(3)`:

```
factorial(3)  needs  3 * factorial(2)
  factorial(2)  needs  2 * factorial(1)
    factorial(1)  returns 1                  (base case reached)
  factorial(2)  returns 2 * 1 = 2
factorial(3)  returns 3 * 2 = 6
```

The calls pile up on the way **down** to the base case, then each one
finishes and returns its answer on the way **back up**. It is called a
**stack** because the last call to start is the first one to finish, like
a stack of plates.

## More Examples

**Sum of an array.** The sum of an array is its first element plus the
sum of the rest:

```typescript
function sum(values: number[], start: number): number {
  if (start >= values.length) {
    return 0;                                  // nothing left to add
  }
  return values[start] + sum(values, start + 1);
}

console.log(sum([4, 8, 15, 16], 0));
```

**Sample input & output:**
```
43
```

**Power.** *x* to the power *n* is *x* times *x* to the power *n − 1*:

```typescript
function power(x: number, n: number): number {
  if (n === 0) {
    return 1;
  }
  return x * power(x, n - 1);
}

console.log(power(2, 10));
```

**Sample input & output:**
```
1024
```

**Reversing a string.** The reverse of a string is the reverse of
everything **after** the first letter, followed by the first letter:

```typescript
function reverse(text: string): string {
  if (text.length <= 1) {
    return text;
  }
  return reverse(text.slice(1)) + text[0];
}

console.log(reverse("recursion"));
```

**Sample input & output:**
```
noisrucer
```

**Binary search, recursively.** Binary search from the last lesson is
naturally recursive: searching the whole array means searching **one
half** of it.

```typescript
function binarySearch(values: number[], target: number, low: number, high: number): number {
  if (low > high) {
    return -1;                                  // base case: empty area
  }

  let mid: number = Math.floor((low + high) / 2);

  if (values[mid] === target) {
    return mid;                                 // base case: found
  } else if (values[mid] < target) {
    return binarySearch(values, target, mid + 1, high);
  } else {
    return binarySearch(values, target, low, mid - 1);
  }
}

let data: number[] = [3, 8, 12, 19, 25, 31, 40];

console.log(binarySearch(data, 31, 0, data.length - 1));
console.log(binarySearch(data, 5, 0, data.length - 1));
```

**Sample input & output:**
```
5
-1
```

## Common Pitfalls

### 1. Infinite recursion

If a function never reaches its base case, it calls itself forever.
Unlike an infinite loop, this one **crashes**, because the call stack
runs out of room:

```typescript
function broken(n: number): number {
  return n * broken(n - 1);        // no base case!
}

try {
  broken(5);
} catch (error) {
  console.log("Crash: " + (error as Error).message);
}
```

**Sample input & output:**
```
Crash: Maximum call stack size exceeded
```

This is called a **stack overflow**. Two questions to ask about every
recursive function: *Is there a base case?* and *Does every recursive
call move closer to it?* (For example, `countdown(n + 1)` or
`factorial` of a negative number with a base case of exactly
`n === 0` would also never stop.)

### 2. Exponential growth

Some recursive functions repeat the **same work** many times. The
Fibonacci numbers (0, 1, 1, 2, 3, 5, 8, ...) are each the sum of the
previous two:

```typescript
let calls: number = 0;

function fib(n: number): number {
  calls++;
  if (n <= 1) {
    return n;
  }
  return fib(n - 1) + fib(n - 2);
}

for (const n of [10, 20, 30]) {
  calls = 0;
  let result: number = fib(n);
  console.log("fib(" + n + ") = " + result + " using " + calls + " calls");
}
```

**Sample input & output:**
```
fib(10) = 55 using 177 calls
fib(20) = 6765 using 21891 calls
fib(30) = 832040 using 2692537 calls
```

Going from `n = 20` to `n = 30` multiplied the work by about 120. Each
call to `fib` makes **two more calls**, many of which compute values
that were already computed. The work roughly doubles every time `n`
goes up by 1. This is **exponential** growth, far worse than the O(n²)
sorts. For comparison, the loop version below does about `n` steps:

```typescript
function fibLoop(n: number): number {
  let previous: number = 0;
  let current: number = 1;

  for (let i: number = 0; i < n; i++) {
    [previous, current] = [current, previous + current];
  }

  return previous;
}

console.log(fibLoop(30));
```

**Sample input & output:**
```
832040
```

## Recursion or Loop?

Anything you can do with recursion you can do with a loop, and vice
versa. Choose recursion when the problem is **naturally made of smaller
copies of itself**, for example walking through folders inside folders,
searching a tree, or sorting by splitting data in half and merging it
back (**merge sort**). Choose a loop when a simple repetition is clear,
because loops are usually faster and use less memory.

!!! abstract "Keywords"
    - **Recursion** — a function calling itself to solve a smaller
      version of the problem
    - **Base case** — the simple case that is answered directly and
      ends the recursion
    - **Recursive case** — the part where the function calls itself with
      a smaller problem
    - **Call stack** — the record of unfinished function calls
    - **Stack overflow** — the crash caused by too many nested calls
      (usually infinite recursion)
    - **Exponential growth** — work that multiplies every time the
      input grows by one step
    - **Merge sort** — a fast recursive sort that splits data in half,
      sorts each half and merges them

---

**Next:** [Exercise 6: Recursion →](6-exercise-recursion.md)
