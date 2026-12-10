# Lesson 5: Analysing Algorithms

**Previous:** [← Exercise 4: Insertion Sort & Binary Search](4-exercise-insertion-sort-and-binary-search.md)

We now have three sorting algorithms and two searching algorithms. A
programmer must be able to answer: **which one should I use?** In this
lesson we learn to **compare algorithms by measuring the work they
do**, so the answer comes from evidence, not guesses.

## Why Not Just Time It?

You can time a program with `performance.now()`:

```typescript
let start: number = performance.now();

let total: number = 0;
for (let i: number = 0; i < 10000000; i++) {
  total += i;
}

let elapsed: number = performance.now() - start;
console.log("Took " + elapsed.toFixed(1) + " ms");
```

The result depends on your computer, what else it is running, and even
the language. The same program might take 8 ms on one machine and 40 ms
on another. Run times are useful for a quick check, but to **compare
algorithms fairly** we count something that does not change from
computer to computer: how many **times the important step happens**,
such as comparisons.

## Counting Comparisons

Here are linear search and binary search, each instrumented to count
the number of elements they look at. We search a sorted array for a
number that is **not** in it (the worst case for both):

```typescript
function linearLooks(values: number[], target: number): number {
  let looks: number = 0;

  for (let i: number = 0; i < values.length; i++) {
    looks++;
    if (values[i] === target) {
      break;
    }
  }

  return looks;
}

function binaryLooks(values: number[], target: number): number {
  let looks: number = 0;
  let low: number = 0;
  let high: number = values.length - 1;

  while (low <= high) {
    looks++;
    let mid: number = Math.floor((low + high) / 2);

    if (values[mid] === target) {
      break;
    } else if (values[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return looks;
}

for (const n of [10, 100, 1000, 1000000]) {
  let data: number[] = [];
  for (let i: number = 0; i < n; i++) {
    data.push(i * 2);               // 0, 2, 4, ... (all even)
  }

  console.log("n = " + n + ": linear " + linearLooks(data, -1) + ", binary " + binaryLooks(data, -1));
}
```

**Sample input & output:**
```
n = 10: linear 10, binary 3
n = 100: linear 100, binary 6
n = 1000: linear 1000, binary 9
n = 1000000: linear 1000000, binary 19
```

Look at the pattern. Every time the array gets **10 times bigger**,
linear search does **10 times more** work. Binary search only does a
few more looks: searching a million items needs only about 20 looks,
because you can only halve a million about 20 times
(2<sup>20</sup> is about a million).

| Algorithm | Looks for n items (worst case) | n = 1 000 000 |
|-----------|-------------------------------|---------------|
| Linear search | n | 1 000 000 |
| Binary search | about log<sub>2</sub>(n) + 1 | about 20 |

## Growth Rates and Big O

What matters most is how the work **grows** as the data gets bigger.
Computer scientists describe this with **Big O notation**, which keeps
only the part that grows fastest:

| Big O | Name | Example | If n doubles... |
|-------|------|---------|-----------------|
| O(1) | constant | reading `values[5]` | the work stays the same |
| O(log n) | logarithmic | binary search | the work goes up by one step |
| O(n) | linear | linear search, sum of an array | the work doubles |
| O(n²) | quadratic | bubble, selection and insertion sort | the work **quadruples** |

Big O describes the **trend** for large n, so we ignore small details
such as "n / 2" versus "n". Only how the work **grows** matters.

## Counting Comparisons in Sorts

To compare sorts we count how many times each one **compares two
elements**. Here are our three sorts again, each returning its
comparison count:

```typescript
function bubbleSort(values: number[]): number {
  let comparisons: number = 0;
  let swapped: boolean = true;
  let pass: number = 0;

  while (swapped) {
    swapped = false;
    pass++;

    for (let i: number = 0; i < values.length - pass; i++) {
      comparisons++;
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        swapped = true;
      }
    }
  }

  return comparisons;
}

function selectionSort(values: number[]): number {
  let comparisons: number = 0;

  for (let start: number = 0; start < values.length - 1; start++) {
    let smallest: number = start;

    for (let i: number = start + 1; i < values.length; i++) {
      comparisons++;
      if (values[i] < values[smallest]) {
        smallest = i;
      }
    }

    [values[start], values[smallest]] = [values[smallest], values[start]];
  }

  return comparisons;
}

function insertionSort(values: number[]): number {
  let comparisons: number = 0;

  for (let i: number = 1; i < values.length; i++) {
    let key: number = values[i];
    let j: number = i - 1;

    while (j >= 0) {
      comparisons++;
      if (values[j] > key) {
        values[j + 1] = values[j];
        j--;
      } else {
        break;
      }
    }

    values[j + 1] = key;
  }

  return comparisons;
}

let sortedData: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let reversedData: number[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
let mixedData: number[] = [6, 3, 9, 1, 10, 4, 8, 2, 7, 5];

console.log("             sorted  reversed  mixed");
console.log("Bubble       " + String(bubbleSort([...sortedData])).padStart(6) + String(bubbleSort([...reversedData])).padStart(10) + String(bubbleSort([...mixedData])).padStart(7));
console.log("Selection    " + String(selectionSort([...sortedData])).padStart(6) + String(selectionSort([...reversedData])).padStart(10) + String(selectionSort([...mixedData])).padStart(7));
console.log("Insertion    " + String(insertionSort([...sortedData])).padStart(6) + String(insertionSort([...reversedData])).padStart(10) + String(insertionSort([...mixedData])).padStart(7));
```

**Sample input & output:**
```
             sorted  reversed  mixed
Bubble            9        45     42
Selection        45        45     45
Insertion         9        45     30
```

(Notice we pass a copy `[...sortedData]` each time so that every
algorithm starts with the same unsorted data.) What do the numbers tell
us, for n = 10?

- **Selection sort** always does 45 comparisons (10 × 9 / 2),
  whatever the order of the data. It does not notice that the array is
  already sorted.
- **Bubble sort** (with the early-exit flag) needs only 9 comparisons on
  sorted data (one pass with no swaps), but 45 on reversed data.
- **Insertion sort** is the fastest on sorted data (9 comparisons) and
  the slowest on reversed data (45), because each key has to be compared
  with everything before it.

For n items the worst case is about **n × (n − 1) / 2** comparisons.
That is why all three are called **O(n²)**: doubling the number of items
roughly **quadruples** the comparisons. Sorting 1000 items needs
roughly 500 000 comparisons; sorting 1 000 000 items would need roughly
500 000 000 000. Faster sorting algorithms exist (for example **merge
sort**, which is O(n log n) and is built using the recursion idea from
the next lesson), but these three are simple and perfectly fine for small
amounts of data.

!!! note "Best, worst and average"
    An algorithm's work can depend on the data. We often look at the
    **best case** (the easiest input), the **worst case** (the hardest
    input), and the **average case**. Worst-case analysis is the most
    useful, because it tells you what you must be prepared for.

## Choosing an Algorithm

| Situation | Good choice | Why |
|-----------|-------------|-----|
| Search an array once | Linear search | Sorting first would cost more than it saves |
| Search the same data many times | Sort once, then binary search | Each search is about log₂(n) looks |
| Sort a small array | Any of the three | The difference is too small to matter |
| Data is nearly sorted, or arrives one item at a time | Insertion sort | Does almost no work on sorted data |
| Very large data | A faster algorithm (such as the built-in `sort`) | O(n²) grows too fast |

!!! abstract "Keywords"
    - **Efficiency** — how much work (time or memory) an algorithm needs
    - **Computational complexity** — how the amount of work grows as
      the amount of data grows
    - **Big O notation** — describes the growth rate, such as O(n) or
      O(n²)
    - **Logarithmic (log n)** — grows very slowly; each doubling of the
      data adds one step
    - **Quadratic (n²)** — doubling the data quadruples the work
    - **Best / worst / average case** — the least, most and typical
      amount of work for a given size
    - **Instrumenting** — adding counters to code to measure the work it
      does

---

**Next:** [Exercise 5: Analysing Algorithms →](5-exercise-analysing-algorithms.md)
