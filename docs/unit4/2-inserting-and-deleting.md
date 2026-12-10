# Lesson 2: Inserting & Deleting Elements

**Previous:** [← Exercise 1: Linear Search & Preconditions](1-exercise-linear-search.md)

Adding an item to the **end** of an array is easy (`push`). But what if
the item has to go in the **middle**, such as a new name in an
alphabetical list? In this lesson we will write our own functions to
**insert** and **delete** array elements, so you understand the work
that happens behind the scenes.

## Why Is the Middle Harder?

Arrays store their elements side by side, each at its own index. To
insert a new element at index 2, every element from index 2 onwards has
to **shift one place to the right** to make room:

```
Insert 99 at index 2 into [10, 20, 30, 40]

Before:   10   20   30   40
index:     0    1    2    3

Shift 40 and 30 one place right:
          10   20   30   30   40      (30 copied right)
          10   20   30   40   40      (we work from the END backwards)

Now place 99 at index 2:
          10   20   99   30   40
```

## Inserting an Element

The shifting must start at the **end** and work backwards. If we
started at the front, we would overwrite elements before we copied
them.

```typescript
/**
 * Inserts an item into an array at the given index.
 * Precondition:  0 <= index <= values.length
 * Postcondition: values is one element longer, item is at values[index],
 *                and the elements that were at index and after have
 *                moved one place to the right.
 */
function insertAt(values: number[], index: number, item: number): void {
  values.push(item);                         // make room at the end

  for (let i: number = values.length - 1; i > index; i--) {
    values[i] = values[i - 1];               // shift right
  }

  values[index] = item;
}

let nums: number[] = [10, 20, 30, 40];

insertAt(nums, 2, 99);
console.log(nums.join(", "));

insertAt(nums, 0, 5);
console.log(nums.join(", "));

insertAt(nums, nums.length, 100);
console.log(nums.join(", "));
```

**Sample input & output:**
```
10, 20, 99, 30, 40
5, 10, 20, 99, 30, 40
5, 10, 20, 99, 30, 40, 100
```

The function changes the array it is given (remember: arrays are passed
by reference), so it returns nothing. Inserting at the front causes the
most shifting; inserting at the end causes none.

## Deleting an Element

To delete the element at an index, every element after it **shifts one
place to the left**, and then we remove the extra element at the end.
This time we work from **front to back**:

```typescript
/**
 * Deletes the element at the given index.
 * Precondition:  0 <= index < values.length
 * Postcondition: values is one element shorter, the elements after
 *                index have moved one place left, and the deleted value
 *                is returned.
 */
function deleteAt(values: number[], index: number): number {
  let removed: number = values[index];

  for (let i: number = index; i < values.length - 1; i++) {
    values[i] = values[i + 1];               // shift left
  }

  values.pop();                              // remove the extra last element
  return removed;
}

let nums: number[] = [5, 10, 20, 99, 30];

console.log("Deleted " + deleteAt(nums, 3));
console.log(nums.join(", "));

console.log("Deleted " + deleteAt(nums, 0));
console.log(nums.join(", "));
```

**Sample input & output:**
```
Deleted 99
5, 10, 20, 30
Deleted 5
10, 20, 30
```

## Deleting by Value

Often we do not know the index, only the value. We combine two
algorithms we already have: a **linear search** to find the index, then
`deleteAt`:

```typescript
function indexOf(values: number[], target: number): number {
  for (let i: number = 0; i < values.length; i++) {
    if (values[i] === target) {
      return i;
    }
  }
  return -1;
}

function deleteAt(values: number[], index: number): number {
  let removed: number = values[index];
  for (let i: number = index; i < values.length - 1; i++) {
    values[i] = values[i + 1];
  }
  values.pop();
  return removed;
}

/**
 * Deletes the first occurrence of a value.
 * Postcondition: returns true if a value was deleted, false if the
 *                value was not in the array (the array is unchanged).
 */
function deleteValue(values: number[], target: number): boolean {
  let index: number = indexOf(values, target);

  if (index === -1) {
    return false;
  }

  deleteAt(values, index);
  return true;
}

let nums: number[] = [4, 8, 15, 16, 23, 42];

console.log(deleteValue(nums, 15));
console.log(deleteValue(nums, 99));
console.log(nums.join(", "));
```

**Sample input & output:**
```
true
false
4, 8, 16, 23, 42
```

## Careful: Deleting Inside a Loop

Suppose we want to delete **every** negative number. A loop that goes
forward and deletes as it goes has a bug:

```typescript
// BUGGY version
let nums: number[] = [3, -1, -2, 5];

for (let i: number = 0; i < nums.length; i++) {
  if (nums[i] < 0) {
    nums.splice(i, 1);     // delete the element at index i
  }
}

console.log(nums.join(", "));
```

**Sample input & output:**
```
3, -2, 5
```

The `-2` survived! When `-1` (index 1) was deleted, `-2` slid into index
1, but the loop then moved on to index 2 and never looked at it. There
are two common fixes: loop **backwards** (so shifting only affects
elements you have already checked), or only add 1 to `i` when you
**don't** delete:

```typescript
let nums: number[] = [3, -1, -2, 5];

for (let i: number = nums.length - 1; i >= 0; i--) {
  if (nums[i] < 0) {
    nums.splice(i, 1);
  }
}

console.log(nums.join(", "));
```

**Sample input & output:**
```
3, 5
```

## Inserting Into a Sorted Array

If an array is already in order, a new item has to go in the right
place to keep it in order. We find the position of the first element
that is **larger** than the new item, and insert there:

```typescript
function insertSorted(values: number[], item: number): void {
  let position: number = 0;

  while (position < values.length && values[position] < item) {
    position++;
  }

  values.push(item);
  for (let i: number = values.length - 1; i > position; i--) {
    values[i] = values[i - 1];
  }
  values[position] = item;
}

let nums: number[] = [10, 20, 30, 40];

insertSorted(nums, 25);
insertSorted(nums, 5);
insertSorted(nums, 50);
console.log(nums.join(", "));
```

**Sample input & output:**
```
5, 10, 20, 25, 30, 40, 50
```

## The Built-In Way

TypeScript's `splice(start, deleteCount, ...items)` does the same job
for you:

```typescript
let nums: number[] = [10, 20, 30, 40];

nums.splice(2, 0, 99);   // insert 99 at index 2 (delete 0 elements)
console.log(nums.join(", "));

nums.splice(1, 1);       // delete 1 element at index 1
console.log(nums.join(", "));
```

**Sample input & output:**
```
10, 20, 99, 30, 40
10, 99, 30, 40
```

`splice` does exactly the shifting we wrote by hand. That matters when
you think about speed: inserting or deleting near the **front** of a
huge array means shifting nearly every element, so it is slow, while
changing the **end** is fast.

!!! abstract "Keywords"
    - **Insert** — put a new element at a position, shifting the
      others right
    - **Delete** — remove an element, shifting the others left
    - **Shifting** — copying elements one place left or right
    - **In place** — changing the original array rather than building a
      new one
    - **`splice(start, deleteCount, ...items)`** — built-in method that
      inserts and/or deletes elements
    - **Sorted insert** — inserting an item so the array stays in order

---

**Next:** [Exercise 2: Inserting & Deleting Elements →](2-exercise-inserting-and-deleting.md)
