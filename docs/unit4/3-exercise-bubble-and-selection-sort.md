# Exercise 3: Bubble & Selection Sort

**Previous:** [← Lesson 3: Bubble & Selection Sort](3-bubble-and-selection-sort.md)

**Due Date:** Tuesday, January 5th, 2027

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`. Do **not** use the built-in `sort()` method in
    this exercise. Write the algorithms yourself.

## Question 1

Create a new file named `u4-e3-1.ts`. Write a function `bubbleSort`
that sorts an array of numbers in **ascending** order. Ask the user for
6 numbers, sort them, and display the sorted array.

**Sample input & output:**
```
Number 1: 40
Number 2: 7
Number 3: 19
Number 4: 3
Number 5: 28
Number 6: 12
Sorted: 3, 7, 12, 19, 28, 40
```

## Question 2

Create a new file named `u4-e3-2.ts`. Write a function `selectionSort`
that sorts an array of numbers in **descending** order. Test it with
`[14, 9, 31, 2, 27, 18]` and display the result.

## Question 3

Create a new file named `u4-e3-3.ts`. Write a program that sorts this
array of strings **alphabetically, ignoring case**, using a sort of
your choice:

```typescript
let names: string[] = ["mia", "Zoe", "adam", "Bob", "Carl"];
```

Display the array before and after sorting.

## Question 4

Create a new file named `u4-e3-4.ts`. Create an array of at least five
objects with a `name` (string) and `mark` (number). Write a function
that sorts the array by `mark` from **highest to lowest**, and use it
to display a ranked list. If two students have the same mark, they must
stay in their **original order** relative to each other. (Hint: think
about whether you swap when the marks are equal.)

**Sample output:**
```
1. Grace - 94
2. Linus - 89
3. Ada - 82
```

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e3-5.ts`. Use this array:

```typescript
let data: number[] = [6, 3, 8, 1, 9, 2];
```

**Part 1)** Without running any code, write in a comment the contents of
the array **after each pass** of bubble sort, and **after each pass**
of selection sort.

**Part 2)** Write both algorithms with a `console.log` of the array
after each pass, and compare your answers to the real output.

**Part 3)** Write a comment answering: which algorithm did fewer
**swaps** on this data? Which did fewer **comparisons**? (Count them if
you need to.)

---

<!-- **Next:** [Lesson 4: Insertion Sort & Binary Search →](4-insertion-sort-and-binary-search.md) -->
**Next:** Lesson 4: (available soon)