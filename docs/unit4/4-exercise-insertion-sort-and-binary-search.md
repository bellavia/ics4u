# Exercise 4: Insertion Sort & Binary Search

**Previous:** [← Lesson 4: Insertion Sort & Binary Search](4-insertion-sort-and-binary-search.md)

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`. Do **not** use the built-in `sort()`,
    `indexOf()` or `includes()` methods in this exercise.

## Question 1

Create a new file named `u4-e4-1.ts`. Write a function `insertionSort`
for an array of **strings**, sorting them alphabetically (ignore
case). Test it with `["pear", "Apple", "fig", "banana", "Cherry"]`.

## Question 2

Create a new file named `u4-e4-2.ts`. Write a function
`binarySearch(values: number[], target: number): number`. Test it with
this array and display the result for each target: `1`, `37`, `100`,
`50` and `0`.

```typescript
let data: number[] = [1, 5, 9, 14, 22, 37, 41, 58, 63, 77, 100];
```

## Question 3

Create a new file named `u4-e4-3.ts`. Create a sorted array of 15
numbers. Write a function `binarySearchSteps(values, target)` that
returns the **number of elements it looks at**. Display the number of
looks for a target at the very start, the very end, the middle, and a
missing number.

## Question 4

Create a new file named `u4-e4-4.ts`. Create an array of at least
**six** `Student` objects (`id`, `name`) that is **sorted by id**. Ask
the user for a student id and use a **binary search on the id** to find
and display the student's name, or "Not found".

**Sample input & output:**
```
Student id: 1115
Alan
```

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e4-5.ts`. Write a **number guessing helper**:
the computer picks a secret whole number from 1 to 1000 (use
`Math.floor(Math.random() * 1000) + 1`) and **you** are the guesser.
Write a program that plays the guesser **automatically** using binary
search: it guesses the middle of the range, is told "higher" or
"lower" by the program, and narrows the range. Display each guess, and
the number of guesses needed.

Add a comment answering: what is the **most** guesses the program could
ever need? (Hint: how many times can you halve 1000?)

---

**Next:** [Lesson 5: Analysing Algorithms →](5-analysing-algorithms.md)
