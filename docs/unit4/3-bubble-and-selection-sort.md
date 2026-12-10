# Lesson 3: Bubble & Selection Sort

**Previous:** [← Exercise 2: Inserting & Deleting Elements](2-exercise-inserting-and-deleting.md)

**Sorting** means putting data in order: marks from highest to lowest,
names alphabetically, products by price. Sorted data is easier for
people to read, and, as we will see in the next lesson, much faster for
a computer to search. In this lesson we learn two simple sorting
algorithms.

## Swapping Two Elements

Almost every sorting algorithm uses a **swap**: exchanging the values at
two positions. We need a temporary variable, otherwise we would
overwrite one of the values:

```typescript
let values: number[] = [8, 3, 5];

// swap the elements at index 0 and index 2
let temp: number = values[0];
values[0] = values[2];
values[2] = temp;

console.log(values.join(", "));
```

**Sample input & output:**
```
5, 3, 8
```

!!! note "Shortcut"
    TypeScript can swap two elements in one line:
    `[values[0], values[2]] = [values[2], values[0]];`. Both versions
    do the same thing. Use whichever you find clearer.

## Bubble Sort

**Bubble sort** repeatedly walks through the array, comparing each pair
of **neighbouring** elements and swapping them if they are in the wrong
order. After the first pass, the **largest** element has "bubbled" to
the end. After the second pass, the second-largest is in place, and so
on.

Here is a trace of a sort of `[5, 2, 4, 1]`:

| Pass | Array at the start | Swaps made | Array at the end |
|------|--------------------|------------|------------------|
| 1 | 5 2 4 1 | 5↔2, 5↔4, 5↔1 | 2 4 1 **5** |
| 2 | 2 4 1 5 | 4↔1 | 2 1 **4 5** |
| 3 | 2 1 4 5 | 2↔1 | **1 2 4 5** |

The bold numbers are in their final places. Since each pass puts one
more element in place, the passes get shorter. Here is the algorithm
(with a line that displays the array after every pass, so we can see
what is happening):

```typescript
function bubbleSort(values: number[]): void {
  for (let pass: number = 1; pass < values.length; pass++) {
    for (let i: number = 0; i < values.length - pass; i++) {
      if (values[i] > values[i + 1]) {
        let temp: number = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
      }
    }
    console.log("After pass " + pass + ": " + values.join(" "));
  }
}

let nums: number[] = [5, 2, 4, 1];

bubbleSort(nums);
console.log("Sorted: " + nums.join(" "));
```

**Sample input & output:**
```
After pass 1: 2 4 1 5
After pass 2: 2 1 4 5
After pass 3: 1 2 4 5
Sorted: 1 2 4 5
```

Why `values.length - pass`? After `pass` passes, the last `pass` elements
are already in place, so the inner loop can stop earlier. The `i + 1` in
the body is why the inner loop must stop before the last index.

### Stopping Early

If an entire pass makes **no swaps**, the array is already sorted and we
can stop. We use a **boolean flag** to notice this:

```typescript
function bubbleSort(values: number[]): number {
  let passes: number = 0;
  let swapped: boolean = true;

  while (swapped) {
    swapped = false;
    passes++;

    for (let i: number = 0; i < values.length - passes; i++) {
      if (values[i] > values[i + 1]) {
        let temp: number = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
        swapped = true;
      }
    }
  }

  return passes;
}

let almostSorted: number[] = [1, 2, 4, 3, 5, 6];
console.log("Passes needed: " + bubbleSort(almostSorted));
console.log(almostSorted.join(" "));
```

**Sample input & output:**
```
Passes needed: 2
1 2 3 4 5 6
```

## Selection Sort

**Selection sort** works differently. It splits the array into a sorted
part (at the front) and an unsorted part. On each pass it **selects the
smallest** element in the unsorted part and **swaps** it into the next
position of the sorted part.

| Pass | Array at the start | Smallest in the unsorted part | Array at the end |
|------|--------------------|-------------------------------|------------------|
| 1 | 5 2 4 1 | 1 (index 3) | **1** 2 4 5 |
| 2 | 1 2 4 5 | 2 (index 1) | **1 2** 4 5 |
| 3 | 1 2 4 5 | 4 (index 2) | **1 2 4** 5 |

```typescript
function selectionSort(values: number[]): void {
  for (let start: number = 0; start < values.length - 1; start++) {
    let smallest: number = start;

    for (let i: number = start + 1; i < values.length; i++) {
      if (values[i] < values[smallest]) {
        smallest = i;
      }
    }

    if (smallest !== start) {
      let temp: number = values[start];
      values[start] = values[smallest];
      values[smallest] = temp;
    }

    console.log("After pass " + (start + 1) + ": " + values.join(" "));
  }
}

let nums: number[] = [5, 2, 4, 1];

selectionSort(nums);
console.log("Sorted: " + nums.join(" "));
```

**Sample input & output:**
```
After pass 1: 1 2 4 5
After pass 2: 1 2 4 5
After pass 3: 1 2 4 5
Sorted: 1 2 4 5
```

The inner loop finds the **index** of the smallest value (just like the
"find the index of the largest" algorithm from earlier). Notice that
selection sort makes **at most one swap per pass**, while bubble sort
may make many.

## Descending Order

To sort from largest to smallest, flip the comparison: use `<` instead
of `>` in bubble sort, or look for the largest instead of the smallest
in selection sort.

## Sorting Text and Objects

The comparison operators `<` and `>` also work on strings. They compare
letter by letter using each character's code, which means **all capital
letters come before all lowercase letters**:

```typescript
console.log("Zed" < "adam");
console.log("Zed".toLowerCase() < "adam".toLowerCase());
```

**Sample input & output:**
```
true
false
```

To ignore case, compare the lowercase versions. To sort **objects**,
compare **one property**, such as `price` or `name`:

```typescript
interface Product {
  name: string;
  price: number;
}

function sortByPrice(products: Product[]): void {
  for (let start: number = 0; start < products.length - 1; start++) {
    let smallest: number = start;

    for (let i: number = start + 1; i < products.length; i++) {
      if (products[i].price < products[smallest].price) {
        smallest = i;
      }
    }

    let temp: Product = products[start];
    products[start] = products[smallest];
    products[smallest] = temp;
  }
}

let items: Product[] = [
  { name: "Monitor", price: 180 },
  { name: "Cable", price: 8.99 },
  { name: "Mouse", price: 25 },
];

sortByPrice(items);

for (const item of items) {
  console.log(item.name + ": $" + item.price.toFixed(2));
}
```

**Sample input & output:**
```
Cable: $8.99
Mouse: $25.00
Monitor: $180.00
```

The only part that changed from the number version is how we **compare**.
That is the idea behind the built-in `sort` method, which accepts a
function that says how to compare two elements. You should now
understand what is going on inside it.

!!! warning "In place"
    Both of our sorts **change** the array they receive. If you need the
    original order as well, make a copy first with `[...values]`.

!!! abstract "Keywords"
    - **Sort** — put data in order (ascending or descending)
    - **Swap** — exchange the values of two elements (needs a temporary
      variable)
    - **Bubble sort** — repeatedly swaps neighbouring elements that are
      out of order
    - **Selection sort** — repeatedly selects the smallest unsorted
      element and swaps it into place
    - **Pass** — one trip through the array
    - **Ascending / descending** — smallest to largest / largest to
      smallest
    - **Sorted part / unsorted part** — the portions of the array that
      are or are not yet in final order

---

**Next:** [Exercise 3: Bubble & Selection Sort →](3-exercise-bubble-and-selection-sort.md)
