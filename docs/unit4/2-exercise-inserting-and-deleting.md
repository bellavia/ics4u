# Exercise 2: Inserting & Deleting Elements

**Previous:** [← Lesson 2: Inserting & Deleting Elements](2-inserting-and-deleting.md)

**Due Date:** Thursday, December 17th, 2026

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`. For Questions 1 to 4, do **not** use `splice`,
    `shift`, `unshift` or `pop` to do the shifting. Write the loops
    yourself (you may use `push` and `pop` to change the length).

## Question 1

Create a new file named `u4-e2-1.ts`. Write the function
`insertAt(values: string[], index: number, item: string): void` for an
array of **strings**. Test it by inserting into the middle, the front
and the end of `["red", "green", "blue"]`, displaying the array each
time.

## Question 2

Create a new file named `u4-e2-2.ts`. Write the function
`deleteAt(values: string[], index: number): string` that deletes the
element at the index and **returns the deleted element**. Test it on a
copy of `["a", "b", "c", "d", "e"]` by deleting the first, a middle,
and the last element.

## Question 3

Create a new file named `u4-e2-3.ts`. Write a function
`deleteAll(values: number[], target: number): number` that deletes
**every** occurrence of the target and returns how many were deleted.
Build it from your own `deleteAt` (copy it from the lesson), and make
sure it works when the target appears **next to itself**:

```
[2, 7, 7, 7, 3, 7]  with target 7  →  removes 4, leaves [ 2, 3 ]
```

## Question 4

Create a new file named `u4-e2-4.ts`. Write a program that keeps a
**sorted** list of names. Start with `["Alan", "Grace", "Linus"]`, then
repeatedly ask the user for a name to add (or `done` to stop). Insert
each name so that the list **stays in alphabetical order**, and display
the list after each insertion. (Hint: compare strings with `<`, and
ignore case with `.toLowerCase()`.)

**Sample input & output:**
```
Name to add (or done): Ada
Ada, Alan, Grace, Linus
Name to add (or done): hedy
Ada, Alan, Grace, hedy, Linus
Name to add (or done): Zed
Ada, Alan, Grace, hedy, Linus, Zed
Name to add (or done): done
```

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e2-5.ts`. Write a function
`removeDuplicates(values: number[]): void` that changes the array **in
place** so that only the **first** occurrence of each value is kept (in
the same order). Use your own `deleteAt`, and loops. Do **not** build a
second array.

```
[4, 2, 4, 7, 2, 9]  →  [ 4, 2, 7, 9 ]
```

Above the function, write a **precondition** and **postcondition**.
Then explain in a comment why you must be careful about the order in
which the loops visit the elements.

---

**Next:** [Lesson 3: Bubble & Selection Sort →](3-bubble-and-selection-sort.md)
<!-- **Next:** Lesson 3: (available soon) -->