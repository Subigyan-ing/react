# Professionals Directory

A small React app built during the Level 4 React workshop. It shows a list of
professionals — name, title, email, a short description — and by the end of
Week 6 you can search them, add new ones, edit them, and delete them. All of it
runs in React state; there is no backend and nothing to install beyond npm.

This branch (`main`) holds the Week 5 code: a static array rendered with
`.map()` and passed down as props. Nothing on the page reacts to a click yet.

## Start here

You are not building this from an empty folder. The design, the CSS and all the
markup are already written — your job is the React.

```bash
git clone https://github.com/Subigyan-ing/react.git
cd react
git checkout boilerplate
npm install
npm run dev
```

Open the URL it prints. You will see the finished layout: a search box, a form,
and three cards with buttons. **None of the buttons do anything.** That is the
point.

Then open `TASKS.md` on that branch and work through the nine tasks in order.
Each one says what to build, which file to open, and how to tell it worked. The
app runs after every task — if it stops running, something in the last task is
wrong, and that is worth fixing before you move on.

You should not need to write any CSS. Every class you need is already in
`src/App.css`.

## What you are learning

| Task | Idea                                                            |
| ---- | --------------------------------------------------------------- |
| 1    | Event handlers — passing a function instead of calling it       |
| 2    | `useState`, and why changing a plain variable renders nothing   |
| 3    | Conditional rendering, and state belonging to one card          |
| 4    | Lifting state up; deleting without mutating the array           |
| 5    | Derived state — compute during render, don't store it           |
| 6    | Controlled inputs, one object of form state, one change handler |
| 7    | Validation as a plain function outside the component            |
| 8    | Editing, and seeding a form by changing its `key`               |
| 9    | Confirming a destructive action                                 |

## Branches

| Branch                      | What's on it                                         |
| --------------------------- | ---------------------------------------------------- |
| `main`                      | Week 5 code — where the workshop picked up           |
| `boilerplate`               | **Start here.** The full design, with no React in it |
| `1-complete` … `9-complete` | The app after each task                              |
| `complete`                  | The finished app                                     |

If you get stuck on task N, `git diff N-complete~1 N-complete` shows that task's
answer and nothing else. Try it yourself first — being stuck for a few minutes
is where most of the learning happens.

## Commands

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # eslint
```
