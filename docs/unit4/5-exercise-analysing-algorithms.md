# Exercise 5: Analysing Algorithms

**Previous:** [← Lesson 5: Analysing Algorithms](5-analysing-algorithms.md)

!!! note "Reminder"
    Put `export {};` at the end of each file that doesn't already start
    with an `import`.

## Question 1

Create a new file named `u4-e5-1.ts`. Copy `linearLooks` and
`binaryLooks` from the lesson. For an array of `n` sorted numbers, find
the number of looks each makes when the target is **missing**, for
`n` = 8, 16, 32, 64, 128 and 256. Display the results in a table, then
write a comment answering: what happens to the binary search count each
time `n` **doubles**?

## Question 2

Create a new file named `u4-e5-2.ts`. Write a function
`countSwaps` that sorts an array with **bubble sort** and returns the
number of **swaps** it made. Test it on a sorted array, a reversed array
and a mixed array of 8 numbers each, and display the three counts.
Then explain in a comment why the reversed array needs the most swaps.

## Question 3

Create a new file named `u4-e5-3.ts`. For arrays of **reversed** data
of length 10, 20, 40 and 80, use your instrumented sorts from the
lesson and display a table of the comparisons made by bubble sort,
selection sort and insertion sort. Write a comment answering: what
happens to the comparison count when the array length **doubles**? What
does that tell you about the Big O of these sorts?

## Question 4

Create a new file named `u4-e5-4.ts`. Using `performance.now()`, time
**bubble sort** and the **built-in** `sort((a, b) => a - b)` on an array
of 20 000 random numbers (copy the array so both sorts get the same
data). Display both times. Then write a comment: why is the built-in
sort so much faster, and why can't you just trust one timing?

!!! note "Hint"
    Random data: `Math.floor(Math.random() * 100000)`.

## Question 5 — [THINK] (Optional)

*Optional — a challenge question. Complete it if you have time or want extra practice.*

Create a new file named `u4-e5-5.ts`. A website has a list of 1 000 000
usernames stored in **alphabetical** order. A new request arrives every
second asking "Is this username taken?".

Write a short answer (in a comment) to each of these:

1. Which search should the site use, and about how many looks does it
   need in the worst case?
2. A new user signs up. What is the **cost** of adding their username
   to the list so that it stays in alphabetical order? (Think about
   Lesson 2.)
3. Suggest one reason the site might **not** store the list in a plain
   array at all. (There is no single right answer. Explain your
   reasoning.)

---

**Next:** [Lesson 6: Recursion →](6-recursion.md)
