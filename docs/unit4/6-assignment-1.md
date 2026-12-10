# Assignment 1

**Previous:** [← Exercise 6: Recursion](6-exercise-recursion.md)

This assignment covers Lessons 1–6. Create a new file for each
question as noted below, inside your `unit-4` folder.

!!! note "Submission"
    Make sure your teacher has been invited to this Replit project.
    Add `export {};` to the end of each file that doesn't already start
    with an `import`. Unless a question says otherwise, you may **not**
    use the built-in `sort()`, `indexOf()`, `includes()` or `splice()`
    methods. Write the algorithms yourself.

## Question 1: Concepts

*Knowledge — 6 marks | Communication — 2 marks*

Create a new file named `u4-a1-1.ts`. Answer each of the following in
a comment at the top of the file, in your own words:

**a)** Show the contents of the array `[7, 3, 5, 1]` after **each pass**
of bubble sort, and after **each pass** of selection sort.

**b)** A program stores 10 000 contacts. For each situation, say whether
you would use a linear search, or sort first and use binary search,
and why: (i) the user looks up one contact, then closes the program;
(ii) the program looks up contacts thousands of times a day.

**c)** Write a **precondition** and **postcondition** for a binary
search function. What can go wrong if the precondition is not met?

**d)** The comparison count of a sort goes from 5 000 to about 20 000
when the number of items doubles. What is its Big O? What would you
expect the count to be if the number of items **tripled**?

**e)** Explain the **base case** and the **recursive case** of this
function, and what happens if it is called with a negative number:

```typescript
function countDown(n: number): number {
  if (n === 0) {
    return 0;
  }
  return 1 + countDown(n - 1);
}
```

## Question 2: Student Rankings

*Application — 10 marks | Thinking — 3 marks | Communication — 2 marks*

Create a new file named `u4-a1-2.ts`. Start with this array of student
objects, which is **kept sorted by `id`** at all times:

```typescript
interface Student {
  id: number;
  name: string;
  mark: number;
}

let students: Student[] = [
  { id: 1007, name: "Grace", mark: 94 },
  { id: 1021, name: "Tim", mark: 70 },
  { id: 1033, name: "Linus", mark: 89 },
  { id: 1042, name: "Ada", mark: 91 },
  { id: 1090, name: "Margaret", mark: 82 },
  { id: 1115, name: "Alan", mark: 70 },
];
```

Repeat a menu until the user chooses Quit:

```
1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
```

- **By mark** displays a numbered ranking from the highest mark to the
  lowest. Students with the **same mark** must stay in the same order
  as in the original list.
- **By name** displays a numbered list in alphabetical order (ignore
  case).
- **Find by id** uses a **binary search** on the `id` and displays the
  student's name and mark, or "Not found".
- **Add** asks for an id, name and mark. If the id already exists
  (use a binary search to check), display an error. Otherwise **insert**
  the student so the array **stays sorted by id**.
- **Delete** uses a binary search on the id and **deletes** the student
  by shifting the later elements left, or displays "Not found".

!!! warning "Rules"
    - Write your own sorting, searching, inserting and deleting
      **functions**, each with a **precondition and postcondition**
      comment.
    - Displaying a ranking must **not** change the order of the real
      `students` array (sort a copy).
    - Do not use the built-in `sort()` or `splice()`.

**Sample input & output:**
```

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 1
1. Grace - 94
2. Ada - 91
3. Linus - 89
4. Margaret - 82
5. Tim - 70
6. Alan - 70

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 2
1. Ada - 91
2. Alan - 70
3. Grace - 94
4. Linus - 89
5. Margaret - 82
6. Tim - 70

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 3
Student id: 1090
Margaret - 82

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 3
Student id: 1000
Not found

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 4
Student id: 1050
Name: Hedy
Mark: 99
Added Hedy

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 4
Student id: 1050
That id already exists.

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 1
1. Hedy - 99
2. Grace - 94
3. Ada - 91
4. Linus - 89
5. Margaret - 82
6. Tim - 70
7. Alan - 70

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 5
Student id: 1007
Deleted Grace

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 5
Student id: 1007
Not found

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 2
1. Ada - 91
2. Alan - 70
3. Hedy - 99
4. Linus - 89
5. Margaret - 82
6. Tim - 70

1) By mark  2) By name  3) Find by id  4) Add  5) Delete  6) Quit
Your choice: 6
```

## Question 3: Algorithm Race

*Application — 5 marks | Thinking — 3 marks | Communication — 2 marks*

Create a new file named `u4-a1-3.ts`. Use this function to make
repeatable "random" test data:

```typescript
function makeData(n: number): number[] {
  let seed: number = 12345;
  let data: number[] = [];

  for (let i: number = 0; i < n; i++) {
    seed = (seed * 16807) % 2147483647;
    data.push(seed % 1000);
  }

  return data;
}
```

Write bubble sort (with the early-exit flag), selection sort and
insertion sort, each **returning the number of comparisons** it made
(count them exactly as in Lesson 5). Then display:

1. A table of the comparisons each sort makes on `makeData(100)` and on
   `makeData(200)`, and the **ratio** between the two (to 2 decimal
   places).
2. A table of the comparisons each sort makes on the **already-sorted**
   200 numbers. (You may use the built-in `sort((a, b) => a - b)` to
   make the sorted copy.)

Each sort must receive a **copy** of the data. At the bottom of your
file, write a comment explaining what the ratios and the sorted-data
table tell you about the efficiency of each algorithm.

**Sample input & output:**
```
Comparisons on random data
Algorithm      n=100     n=200   ratio
Bubble         4740     19747    4.17
Selection      4950     19900    4.02
Insertion      2474      9845    3.98

Comparisons on already-sorted data (n=200)
Bubble          199
Selection     19900
Insertion       199
```

## Question 4: Recursive Tools

*Application — 6 marks | Thinking — 2 marks | Communication — 1 mark*

Create a new file named `u4-a1-4.ts`. Write these **recursive**
functions (no loops inside them):

- `countVowels(text: string): number` returns how many vowels (`a`, `e`,
  `i`, `o`, `u`, in either case) are in the text.
- `isSorted(values: number[], start: number): boolean` returns `true` if
  the elements from index `start` to the end are in ascending order.
- `maxOf(values: number[], start: number): number` returns the largest
  element from index `start` to the end (assume the array is not
  empty).

Test them as shown below. Above each function, write a comment naming
its **base case** and its **recursive case**.

```typescript
console.log(countVowels("Recursion"));
console.log(countVowels("rhythm"));
console.log(isSorted([1, 3, 5, 9], 0));
console.log(isSorted([1, 5, 3], 0));
console.log(maxOf([4, 18, 7, 2], 0));
```

**Sample input & output:**
```
4
0
true
false
18
```

---

*This is the final assignment for this unit.*
