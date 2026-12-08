# Supplementary: Creating a TypeScript Project in StackBlitz

In this lesson you'll create, write, compile, and run your first
TypeScript file using **StackBlitz**.

## Creating and Opening a File

You can create new files directly from the terminal. Try typing this
into the terminal:

```bash
touch hello.ts
```

`touch` creates a new, empty file — in this case one called `hello.ts`.

You can confirm the file was created by typing:

```bash
ls
```

`ls` (short for "list") shows every file in your current folder. You
should see `hello.ts` listed alongside your other files.

![touch and ls commands](../assets/images/stackblitz-touch-ls-terminal.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

You can also confirm this visually in the **Files** panel (circled
below) on the left — `hello.ts` should now appear in that list too

![Files panel showing hello.ts](../assets/images/stackblitz-touch-ls-files.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

**To open the file and start coding:**

**Step 1.** Click `hello.ts` in the file explorer on the left — it opens
in the code editor, ready for you to type

![hello.ts opened, empty](../assets/images/stackblitz-hello-ts-empty.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

Notice `hello.ts` is now highlighted in the file explorer (circled above,
left) — that shows it's the file currently open. The large blank area on
the right (also circled) is the code editor — that's where you'll
actually type your code.

Write your code in the editor. For example:

```typescript
console.log("Hello, TypeScript!");
```

![hello.ts with unsaved code](../assets/images/stackblitz-hello-ts-unsaved.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

!!! warning "Save your file"
    Notice the **white dot** next to `hello.ts` at the top of the editor
    (circled above) — that dot means the file has unsaved changes. The
    code you just typed (also circled above) only exists in the editor
    until you save it. Press **Ctrl+S** (or **Cmd+S** on a Mac), or click
    the **Save** button in the top-left corner (also circled above), to
    save your code. The dot disappears once the file is saved. If you try
    to compile or run a file before saving it, StackBlitz will use the
    old, saved version — not what you just typed.

Once you're editing, the terminal stays open in the background — click
back into it any time to compile and run your file.

**Step 1.** Install TypeScript in your project (only needs to be done
once per project):

```bash
npm install typescript --save-dev
```

**Step 2.** Compile your file into plain JavaScript:

```bash
npx tsc hello.ts
```

Take a look at the **Files** panel on the left after running these two
commands (circled below). This starter project already comes with
**`package.json`** and **`package-lock.json`** — files that keep track
of which packages your project depends on — so `npm install` doesn't add
those here; it just creates a `node_modules` folder behind the scenes.
Then compiling with `npx tsc hello.ts` adds **`hello.js`** — the plain
JavaScript version of your code that was just created alongside
`hello.ts`.

![hello.js appears in Files](../assets/images/stackblitz-hello-js-appears.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

**Step 3.** Run the compiled file:

```bash
node hello.js
```

- `npx tsc hello.ts` — runs the TypeScript compiler on your file. It
  checks your code for type errors, then converts `hello.ts` into a
  plain JavaScript file called `hello.js`. Node can't run TypeScript
  directly, so this translation step is required.
- `node hello.js` — runs the compiled JavaScript file, actually
  executing your code and printing the output to the terminal.

In short: **compile, then run** — two separate steps, since TypeScript
never runs directly; it always gets converted to JavaScript first.

![Terminal showing install, compile, and run](../assets/images/stackblitz-compile-run-terminal.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

You should see `Hello, TypeScript!` printed in the terminal — your code
compiled and ran successfully.

## Checking Your Work

Now that you've compiled and run your file, run `ls` again in the
terminal:

```bash
ls
```

![ls output showing new files](../assets/images/stackblitz-checking-work-ls.png){: width="700" style="display:block;margin:0 auto;border:1px solid #ccc;border-radius:8px;" }

You can check this two different ways at once: the **terminal** output
and the **Files** panel (both circled above). You should notice a few
new things compared to before:

- **`hello.js`** — the compiled JavaScript file created by `npx tsc`
- **`node_modules`** — a folder created by `npm install`, containing
  the TypeScript compiler itself
- **`package.json`** and **`package-lock.json`** — files that keep
  track of which packages your project depends on

!!! note "Tidying up the terminal"
    After running a bunch of commands, your terminal can get cluttered
    with old output. Typing:

    ```bash
    clear
    ```

    wipes everything currently shown in the terminal and gives you a
    fresh, empty prompt. It doesn't undo anything or delete any files —
    it just clears the *display* so it's easier to read. Your command
    history is still there; you can still press the up arrow to bring
    back previous commands even after clearing.

!!! abstract "Keywords"
    - **`touch`** — creates a new, empty file
    - **`ls`** — lists files and folders in the current location
    - **`.ts` file** — a TypeScript source code file
    - **Compile** — translating code into a form the computer can run
      (`npx tsc`)
    - **`.js` file** — the plain JavaScript file produced by compiling
    - **`npm install`** — downloads and installs a package (like
      TypeScript itself)
    - **`node_modules`** — a folder holding installed packages
    - **`package.json`** — a file tracking which packages a project
      depends on
    - **`clear`** — clears the terminal's display without affecting
      files
