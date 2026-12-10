# Lesson 4: Insertion Sort & Binary Search

**Previous:** [← Exercise 3: Bubble & Selection Sort](3-exercise-bubble-and-selection-sort.md)

In this lesson we learn a third sorting algorithm, **insertion sort**,
and then use sorted data to search much faster with **binary search**.

## Insertion Sort

Insertion sort works the way many people sort a hand of playing cards.
You pick up the cards one at a time and **insert** each new card into
its correct place among the cards you already hold.

The array is again split into a **sorted part** (at the front) and an
**unsorted part**. The first element alone counts as sorted. On each
pass we take the **next** element (the **key**), shift every larger
element in the sorted part one place to the right, and drop the key
into the gap. (This is the insert-with-shifting idea from Lesson 2.)

| Pass | Key | What happens | Array at the end |
|------|-----|--------------|------------------|
| 1 | 2 | 5 is larger, so it shifts right; 2 goes in front | 2 5 \| 4 1 |
| 2 | 4 | 5 shifts right; 4 goes after 2 | 2 4 5 \| 1 |
| 3 | 1 | 5, 4 and 2 all shift right; 1 goes at the front | 1 2 4 5 |

```typescript
function insertionSort(values: number[]): void {
  for (let i: number = 1; i < values.length; i++) {
    let key: number = values[i];
    let j: number = i - 1;

    while (j >= 0 && values[j] > key) {
      values[j + 1] = values[j];   // shift right
      j--;
    }

    values[j + 1] = key;           // drop the key into the gap
    console.log("After pass " + i + ": " + values.join(" "));
  }
}

let nums: number[] = [5, 2, 4, 1];

insertionSort(nums);
console.log("Sorted: " + nums.join(" "));
```

**Sample input & output:**
```
After pass 1: 2 5 4 1
After pass 2: 2 4 5 1
After pass 3: 1 2 4 5
Sorted: 1 2 4 5
```

Two details are worth noticing:

- `j >= 0` must be checked **before** `values[j]`. Otherwise we would
  read `values[-1]`.
- If the array is **already sorted**, the `while` loop never runs, so
  insertion sort is very fast on data that is nearly in order.

Insertion sort is also useful when data arrives **one item at a time**:
each new item can be inserted into an already sorted list, just like the
sorted insert in Lesson 2.

## Binary Search

A **binary search** finds a target in a **sorted** array by repeatedly
cutting the search area **in half**. It works the way you guess a number
from 1 to 100 when told "higher" or "lower": guess the middle first.

1. Look at the **middle** element.
2. If it is the target, you are done.
3. If the target is **smaller**, throw away the middle and everything
   to its right, and repeat on the left half.
4. If the target is **larger**, throw away the middle and everything to
   its left, and repeat on the right half.
5. If nothing is left to look at, the target is not there.

We track the search area with two indexes, `low` and `high`:

```typescript
/**
 * Precondition:  values is sorted in ascending order.
 * Postcondition: returns an index where target is found, or -1.
 */
function binarySearch(values: number[], target: number): number {
  let low: number = 0;
  let high: number = values.length - 1;

  while (low <= high) {
    let mid: number = Math.floor((low + high) / 2);
    console.log("Looking at index " + mid + " (" + values[mid] + ")");

    if (values[mid] === target) {
      return mid;
    } else if (values[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

let data: number[] = [3, 8, 12, 19, 25, 31, 40];

console.log("Found at " + binarySearch(data, 25));
console.log("Found at " + binarySearch(data, 5));
```

**Sample input & output:**
```
Looking at index 3 (19)
Looking at index 5 (31)
Looking at index 4 (25)
Found at 4
Looking at index 3 (19)
Looking at index 1 (8)
Looking at index 0 (3)
Found at -1
```

Searching for `25` took 3 looks instead of the 5 a linear search would
need. Searching for `5` (which is missing) took 3 looks, and the
`low <= high` condition stopped the loop when the search area became
empty.

!!! warning "The precondition matters"
    Binary search **only works on sorted data**. On an unsorted array it
    may throw away the half that contains the target and return `-1`
    even though the target is there. Binary search itself cannot
    detect this. It is the caller's responsibility to meet the
    precondition.

## Binary Search on Text

Binary search works on anything that can be put in order, including
strings:

```typescript
function binarySearchText(values: string[], target: string): number {
  let low: number = 0;
  let high: number = values.length - 1;

  while (low <= high) {
    let mid: number = Math.floor((low + high) / 2);

    if (values[mid] === target) {
      return mid;
    } else if (values[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

let names: string[] = ["Ada", "Alan", "Grace", "Linus", "Margaret"];

console.log(binarySearchText(names, "Linus"));
console.log(binarySearchText(names, "Tim"));
```

**Sample input & output:**
```
3
-1
```

## Sort Once, Search Many Times

Sorting costs work, so is binary search worth it? If you search an array
**once**, a linear search is simpler. But if you search the same data
**many times** (a phone's contact list, a database of customers), you
sort **once** and then every search is very fast. In the next lesson we
will measure exactly how fast.

!!! abstract "Keywords"
    - **Insertion sort** — builds a sorted part by inserting each next
      element into its correct place
    - **Key** — the element being inserted on the current pass
    - **Binary search** — repeatedly halves the search area of a
      **sorted** array
    - **`low`, `high`, `mid`** — the ends and middle of the current
      search area
    - **Precondition (sorted)** — the requirement that makes binary
      search correct

---

**Next:** [Exercise 4: Insertion Sort & Binary Search →](4-exercise-insertion-sort-and-binary-search.md)
