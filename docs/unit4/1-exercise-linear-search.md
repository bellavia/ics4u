# Exercise 1: Linear Search & Preconditions

**Previous:** [← Lesson 1: Linear Search & Preconditions](1-linear-search.md)

**Due Date:** Monday, December 14th, 2026

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`. Your functions should **return** values rather
    than print them, unless a question says otherwise.

## Question 1

Create a new file named `u4-e1-1.ts`. Write a function
`countOccurrences(values: number[], target: number): number` that
returns how many times `target` appears in the array. Test it with:

```
countOccurrences([4, 7, 4, 9, 4, 1], 4)  →  3
countOccurrences([4, 7, 4, 9, 4, 1], 5)  →  0
```

## Question 2

Create a new file named `u4-e1-2.ts`. Write a function
`findAll(values: number[], target: number): number[]` that returns an
array of **every index** where `target` appears (an empty array if
there are none). Test it with:

```
findAll([4, 7, 4, 9, 4, 1], 4)  →  [ 0, 2, 4 ]
```

## Question 3

Create a new file named `u4-e1-3.ts`. Create an array of at least five
`Product` objects (`id`, `name`, `price`). Write a function
`findByName(products, name)` that returns the **index** of the first
product whose name matches (ignoring case), or `-1`. Ask the user for a
product name and display the product's name and price, or a "not
found" message.

## Question 4

Create a new file named `u4-e1-4.ts`. Write a function
`linearSearchCount(values, target)` that returns **how many
comparisons** a linear search makes. Use an array of 10 numbers of your
choice and display the number of comparisons when the target is:

1. the first element
2. the last element
3. in the middle
4. not in the array

Then write a comment explaining how the answers relate to the length of
the array.

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e1-5.ts`. Write a function
`findLast(values: number[], target: number): number` that returns the
index of the **last** occurrence of the target (or `-1`).

Above the function, write a **precondition** and **postcondition**
comment. Then write at least **five test cases** as `console.log` calls
that include **edge cases**: an empty array, a single-element array, a
target that appears more than once, a target at the very start, and a
missing target. Write the expected result beside each one in a comment.

---

<!-- **Next:** [Lesson 2: Inserting & Deleting Elements →](2-inserting-and-deleting.md) -->
**Next:** Lesson 2: (available soon)