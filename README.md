# Vue Fundamentals Demo

Vue Fundamentals Demo is a small learning project for people who are learning Vue.

The app is intentionally simple. It shows a task list, a status section, page navigation, and a theme menu. These features are useful because they demonstrate common Vue ideas without making the project too large or difficult to follow.

## What You Can Learn From This Project

- How a Vue app starts from `main.ts`.
- How Vue single-file components work with `<script setup>`, `<template>`, and styles.
- How reactive state works with `ref`.
- How `onMounted` runs code after a component appears on the page.
- How to show different content with `v-if`, `v-else-if`, and `v-else`.
- How to repeat a list with `v-for`.
- How to handle button clicks and form submits with `v-on`.
- How two-way input binding works with `v-model`.
- How to load initial data from an API and store it in reactive state.
- How Vue Router changes pages.
- How Tailwind CSS utility classes are used in Vue templates.
- How a small theme switcher can store a user preference.

## Demo Features

The Home page includes a simple interactive demo:

- Load an initial task list when the page is mounted.
- Add a new task.
- Edit an existing task.
- Delete a task.
- Change the current status between `Active`, `Pending`, and `Other`.
- Open an external link.

The Other page keeps the welcome content and is useful for learning how a second route works.

## Read This Next

After you run the app, read [HOW_VUE_WORKS.md](./HOW_VUE_WORKS.md).

That guide explains how this project fits together step by step, from `index.html` to `main.ts`, `App.vue`, Vue Router, and the page components. It is written for readers who are learning Vue, so it is a good companion while you explore the source code.

## Requirements

Install Node.js first.

This project supports:

```txt
^20.19.0 || >=22.12.0
```

You can check your Node.js version with:

```sh
node --version
```

## Getting Started

Install the project dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Open this URL in your browser:

```txt
http://localhost:3000
```

Build the app for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Run unit tests:

```sh
npm run test:unit
```

Run linting:

```sh
npm run lint
```

Format source files:

```sh
npm run format
```

## Project Structure

```txt
.
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── base.css
│   │   ├── logo.svg
│   │   └── main.css
│   ├── components/
│   │   ├── icons/
│   │   ├── ThemeMenu.vue
│   │   ├── TheWelcome.vue
│   │   └── WelcomeItem.vue
│   ├── lib/
│   │   ├── buttonStyles.ts
│   │   └── types.ts
│   ├── router/
│   │   ├── index.ts
│   │   └── routes.ts
│   ├── views/
│   │   ├── HomeView.vue
│   │   └── OtherView.vue
│   ├── App.css
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── vite.config.ts
└── vitest.config.ts
```

## Suggested Reading Path

If you are learning Vue, read the files in this order:

1. `index.html`
2. `src/main.ts`
3. `src/App.vue`
4. `src/router/routes.ts`
5. `src/views/HomeView.vue`
6. `src/views/OtherView.vue`
7. `src/components/ThemeMenu.vue`

This order follows the same path the browser takes when the app starts.

## How The App Starts

The browser first loads `index.html`.

Inside that file, there is a root element:

```html
<div id="app"></div>
```

Vue uses this element as the place where the app appears on the page.

Then `src/main.ts` creates the Vue app, installs the router, imports the global CSS, and mounts the app into `#app`.

In simple words:

```txt
index.html -> main.ts -> App.vue -> current route page
```

## Important Files

### `src/main.ts`

This is the entry file for the Vue app.

It does three important things:

- Imports global styles.
- Creates the Vue app.
- Mounts the app into the page.

### `src/App.vue`

This is the root component.

It contains the layout that appears on every page:

- The sticky header.
- The app title, `Vue Fundamentals Demo`.
- The navigation links.
- The theme menu.
- `<RouterView />`, where the active page is displayed.

`<RouterView />` is important. Vue Router replaces it with the component for the current URL.

### `src/router/routes.ts`

This file defines the pages in the app.

Current routes:

- `/` shows `HomeView.vue`.
- `/other` shows `OtherView.vue`.

When you click a navigation link, Vue Router changes the page without fully reloading the browser.

### `src/views/HomeView.vue`

This is the main demo page.

It teaches several core Vue ideas:

- `ref` creates reactive data.
- `onMounted` runs setup work after the component is mounted.
- `v-model` connects inputs to data.
- `v-on:click` runs functions when buttons are clicked.
- `v-on:submit.prevent` handles a form without refreshing the page.
- `v-for` renders every task in the task list.
- `v-if` and `v-else-if` show different status text.

The task list is loaded after the Home page mounts, then stored in reactive state. Because the list is reactive, the page updates automatically when the initial data arrives or when a task is added, edited, or deleted.

### `src/views/OtherView.vue`

This page contains the welcome content.

It is useful for seeing how a second page is connected to Vue Router.

### `src/components/`

This folder contains reusable UI pieces.

- `ThemeMenu.vue` controls the light, dark, and system theme options.
- `TheWelcome.vue` contains reusable welcome content.
- `WelcomeItem.vue` is used inside the welcome content.
- `icons/` stores small icon components.

Components help you split a page into smaller pieces. This makes the app easier to read and maintain.

### `src/lib/`

This folder stores shared code.

- `buttonStyles.ts` contains reusable CSS class strings.
- `types.ts` contains shared TypeScript types and enums.

For example, the task status values come from `Status` in `types.ts`.

### `src/assets/`

This folder stores global styling and assets.

- `main.css` imports Tailwind CSS and the base stylesheet.
- `base.css` defines theme colors, CSS variables, resets, and base typography.
- `logo.svg` is the Vue logo asset.

## Vue Concepts In This Demo

### Reactive State With `ref`

In Vue, reactive state means data that can update the page automatically.

Example from the Home page:

```ts
const tasks = ref(['Task One', 'Task Two', 'Task Three'])
```

When the app adds or removes a task, Vue notices the change and updates the list in the browser.

### Forms With `v-model`

`v-model` connects an input field to a variable.

When the user types into the input, the variable updates. When the variable changes, the input also updates.

### Events With `v-on`

`v-on` listens for user actions.

Examples:

- `v-on:click` listens for a button click.
- `v-on:submit.prevent` listens for a form submit and prevents the browser from refreshing.

### Lists With `v-for`

`v-for` repeats markup for each item in an array.

This project uses it to render every task in the task list.

### Conditional UI With `v-if`

`v-if`, `v-else-if`, and `v-else` show different UI depending on the current state.

This project uses them to show the current status as `Active`, `Pending`, or `Other`.

## Styling

This project uses Tailwind CSS and a few regular CSS files.

Tailwind classes are written directly in Vue templates, for example:

```vue
<button class="rounded-lg px-4 py-2">Add</button>
```

Regular CSS is also used for shared layout and theme styles:

- `src/App.css` styles the header and navigation.
- `src/assets/base.css` defines theme colors and global page styles.

## Theme Switching

The theme menu is in `src/components/ThemeMenu.vue`.

It supports:

- `System`: follow the user's operating system theme.
- `Light`: use light mode.
- `Dark`: use dark mode.

The selected theme is saved in `localStorage` with this key:

```txt
theme-preference
```

The current theme is applied to the `<html>` element with a `data-theme` attribute.

Example:

```html
<html data-theme="dark">
```

The colors are controlled by CSS variables in `src/assets/base.css`.

## Adding A New Page

Create a new file in `src/views/`.

Example:

```txt
src/views/ContactView.vue
```

Add the page to `src/router/routes.ts`:

```ts
{
  path: '/contact',
  name: 'contact',
  component: () => import('../views/ContactView.vue'),
}
```

Add a navigation link in `src/App.vue`:

```vue
<RouterLink to="/contact">Contact</RouterLink>
```

Now the user can visit `/contact`.

## Adding A New Component

Create a component inside `src/components/`.

Example:

```txt
src/components/MyButton.vue
```

Use it in another component or view:

```vue
<script setup lang="ts">
import MyButton from '@/components/MyButton.vue'
</script>

<template>
  <MyButton />
</template>
```

## Useful Commands

```sh
npm run dev
```

Starts the local development server.

```sh
npm run build
```

Checks TypeScript and builds the production version.

```sh
npm run test:unit
```

Runs unit tests.

```sh
npm run lint
```

Checks and fixes code style issues.

```sh
npm run format
```

Formats source files with Prettier.

## Suggested Practice Ideas

If you want to learn by changing the app, try these small exercises:

- Change the default task names.
- Add one more status value.
- Disable the `Add` button when the input is empty.
- Add a task counter.
- Move the task list into its own component.
- Add a new route, such as `/notes`.
- Change the theme colors in `src/assets/base.css`.

Small changes are the best way to learn Vue. Make one change, run the app, and check what happened in the browser.
