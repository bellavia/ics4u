# Exercise 6: Recursion

**Previous:** [← Lesson 6: Recursion](6-recursion.md)

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`. In this exercise, your solutions must be
    **recursive**, with no loops (`for` or `while`) inside the function
    being tested.

## Question 1

Create a new file named `u4-e6-1.ts`. Write a recursive function
`sumTo(n: number): number` that returns 1 + 2 + ... + n. Test it with
`sumTo(5)` (15) and `sumTo(100)` (5050).

## Question 2

Create a new file named `u4-e6-2.ts`. Write a recursive function
`sumDigits(n: number): number` that returns the sum of the digits of a
positive whole number: `sumDigits(4829)` is 4 + 8 + 2 + 9 = 23. (Hint:
`n % 10` is the last digit, and `Math.floor(n / 10)` is everything
else.) Ask the user for a number and display the result.

**Sample input & output:**
```
Enter a positive whole number: 4829
The sum of the digits is 23
```

## Question 3

Create a new file named `u4-e6-3.ts`. Write a recursive function
`isPalindrome(text: string): boolean` that returns `true` if the text
reads the same forwards and backwards (ignore case). Check the first
and last letters, then ask the same question about what is **between**
them. Test with `"racecar"`, `"Level"` and `"hello"`.

## Question 4

Create a new file named `u4-e6-4.ts`. Write a recursive function
`countDown(n)` that displays the numbers from `n` down to 1, then
`Done!`. Then write a second function `countUp(n)` that displays the
numbers from 1 up to `n` **using recursion**, with the `console.log`
**after** the recursive call. Write a comment explaining why moving the
`console.log` changes the order.

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e6-5.ts`. The **greatest common divisor**
of two numbers can be found with **Euclid's algorithm**: the GCD of `a`
and `b` is `a` if `b` is 0, and otherwise it is the GCD of `b` and
`a % b`. Write a recursive `gcd(a, b)` and test it with
`gcd(48, 18)` (6) and `gcd(17, 5)` (1).

## Question 6 — [THINK]

Create a new file named `u4-e6-6.ts`. Here is a recursive function with
two bugs:

```typescript
function sumTo(n: number): number {
  return n + sumTo(n - 1);
}
```

**Part 1)** Explain in a comment what happens when you call
`sumTo(3)`, and why.

**Part 2)** Fix it.

**Part 3)** Write a **second** recursive function `fibMemo(n)` that
avoids repeated work by storing already-computed values in an object or
array (this is called **memoization**). Use a counter to show that
`fibMemo(30)` uses far fewer calls than the 2 692 537 that the plain
`fib(30)` needed.

---

**Next:** [Assignment 1 →](6-assignment-1.md)
