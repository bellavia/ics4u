# Lesson 1: Linear Search & Preconditions

**Previous:** [← Assignment 2](../unit3/7-assignment-2.md)

Searching for data is one of the most common jobs a program does:
finding a contact, a product, a student. In this unit we will study
**algorithms** for searching, inserting, deleting and sorting data in
arrays, and learn how to **compare** them. We start with the simplest
search.

## Setting Up This Unit's Folder

Just like in the last unit, create a new folder for this unit's work:

```bash
mkdir unit-4
cd unit-4
```

## What Is an Algorithm?

An **algorithm** is a precise, step-by-step procedure for solving a
problem. A good algorithm has:

- **Input**: the data it starts with
- **Output**: the result it produces
- **Definiteness**: every step is clear and unambiguous
- **Finiteness**: it always ends

## Linear Search

A **linear search** (also called a sequential search) checks the
elements of an array **one at a time, in order**, until it finds the
target or reaches the end. You used this idea in earlier courses; now we
will write it as a proper, reusable function:

```typescript
function linearSearch(values: number[], target: number): number {
  for (let i: number = 0; i < values.length; i++) {
    if (values[i] === target) {
      return i;
    }
  }
  return -1;
}

let marks: number[] = [72, 88, 45, 91, 67, 88];

console.log(linearSearch(marks, 91));
console.log(linearSearch(marks, 88));
console.log(linearSearch(marks, 50));
```

**Sample input & output:**
```
3
1
-1
```

The function returns the **index** of the first match, or `-1` if the
target is not in the array. We use `-1` because it can never be a real
index. Notice that:

- the search stops at the **first** match (`88` is found at index 1, not
  index 5)
- `return` inside the loop ends the whole function immediately

TypeScript has built-in versions of this idea: `values.indexOf(target)`
and `values.includes(target)`. Writing it yourself shows you what they
do, and lets you change the rule for what counts as a "match".

## Searching Text and Objects

The same algorithm works on strings. For non-numeric data we have to
decide what "equal" means. Should `"ada"` match `"Ada"`?

```typescript
function findName(names: string[], target: string): number {
  for (let i: number = 0; i < names.length; i++) {
    if (names[i].toLowerCase() === target.toLowerCase()) {
      return i;
    }
  }
  return -1;
}

let names: string[] = ["Ada", "Grace", "Alan", "Linus"];

console.log(findName(names, "alan"));
console.log(findName(names, "Tim"));
```

**Sample input & output:**
```
2
-1
```

For an array of objects, search on **one property**:

```typescript
interface Student {
  id: number;
  name: string;
}

function findById(students: Student[], id: number): number {
  for (let i: number = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return i;
    }
  }
  return -1;
}

let students: Student[] = [
  { id: 1042, name: "Ada" },
  { id: 1007, name: "Grace" },
  { id: 1115, name: "Alan" },
];

let pos: number = findById(students, 1115);
console.log(pos >= 0 ? students[pos].name : "Not found");
```

**Sample input & output:**
```
Alan
```

## Counting Comparisons

How much work does a linear search do? We can measure that by counting
**comparisons** (how many times we check an element against the
target):

```typescript
function linearSearchCount(values: number[], target: number): number {
  let comparisons: number = 0;

  for (let i: number = 0; i < values.length; i++) {
    comparisons++;
    if (values[i] === target) {
      break;
    }
  }

  return comparisons;
}

let data: number[] = [5, 12, 9, 33, 21, 8, 40, 17];

console.log("Target at the front: " + linearSearchCount(data, 5));
console.log("Target at the back:  " + linearSearchCount(data, 17));
console.log("Target missing:      " + linearSearchCount(data, 99));
```

**Sample input & output:**
```
Target at the front: 1
Target at the back:  8
Target missing:      8
```

For an array of **n** elements:

| Case | Comparisons |
|------|-------------|
| **Best case** (target is first) | 1 |
| **Worst case** (target is last, or missing) | n |
| **Average** (target is somewhere in the middle) | about n / 2 |

Searching a million items could take a million comparisons. In a later
lesson we will see a much faster way, but it has a catch: the array has
to be **sorted** first.

## Preconditions and Postconditions

When we write a function, we should be precise about what it needs and
what it promises. These are called its **contract**:

- A **precondition** is something that must be **true before** the
  function runs, for the function to work correctly.
- A **postcondition** is something that is **guaranteed to be true
  after** the function finishes, if the precondition was met.

We write them as comments above the function:

```typescript
/**
 * Finds the first position of a target in an array.
 *
 * Precondition:  values is an array of numbers (it may be empty).
 * Postcondition: returns the index of the first element equal to target,
 *                or -1 if there is none. The array is not changed.
 */
function linearSearch(values: number[], target: number): number {
  for (let i: number = 0; i < values.length; i++) {
    if (values[i] === target) {
      return i;
    }
  }
  return -1;
}
```

Writing these before you code helps you think about **edge cases**
(empty arrays, one element, duplicates) and makes it much easier to test
your function. Later, you will see that some algorithms have a
precondition that is not so easy to meet.

!!! note "Postconditions can say what is *not* changed"
    "The array is not changed" is an important promise. Compare that to
    a function that sorts an array in place: its postcondition would say
    that the array **is** changed, and describe how.

!!! abstract "Keywords"
    - **Algorithm** — a precise, step-by-step procedure that solves a
      problem and always ends
    - **Linear search** — checking elements one at a time, in order,
      until the target is found or the end is reached
    - **Comparison** — checking one element against another (or a
      target)
    - **Best case / worst case** — the least / most work an algorithm
      can do on an input of a given size
    - **Precondition** — what must be true before a function runs
    - **Postcondition** — what is guaranteed to be true after it runs
    - **Edge case** — an unusual input (empty array, one element,
      duplicates) that tests whether a function is correct

---

**Next:** [Exercise 1: Linear Search →](1-exercise-linear-search.md)
