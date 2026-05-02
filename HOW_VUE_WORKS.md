# How Vue Works

This guide explains Vue from the point of view of this project. It is written for someone who is new to Vue and wants to understand what happens when the app starts, how files connect together, and when to use each Vue pattern.

The examples in this project focus on fundamental Vue concepts: components, reactive state, template directives, events, two-way input binding, routing, and lifecycle hooks such as `onMounted`.

## The Big Idea

Vue helps you build a web page from small pieces called components.

A component usually contains:

```vue
<script setup lang="ts">
// Data and functions live here
</script>

<template>
  <!-- HTML-like UI lives here -->
</template>

<style scoped>
/* Optional component styles live here */
</style>
```

In this project, a file like this is a Vue component:

```txt
src/views/HomeView.vue
```

Vue reads the data and functions from the `<script setup>` block, then uses the `<template>` block to show the UI in the browser.

## App Startup Flow

When you open the app in the browser, the files connect like this:

```txt
Browser
  |
  v
index.html
  |
  | has <div id="app"></div>
  | loads /src/main.ts
  v
src/main.ts
  |
  | creates the Vue app
  | installs the router
  | mounts the app into #app
  v
src/App.vue
  |
  | shows the header
  | shows navigation
  | has <RouterView />
  v
Vue Router
  |
  | checks the current URL
  v
src/views/HomeView.vue
  |
  v
User sees the page
```

Short version:

```txt
index.html
  -> main.ts
    -> App.vue
      -> RouterView
        -> current page view
```

## `index.html`

This is the plain HTML file that the browser loads first.

Important part:

```html
<div id="app"></div>
<script type="module" src="/src/main.ts"></script>
```

The `<div id="app"></div>` is empty at first. Vue will later put the whole app inside this div.

Think of it like this:

```txt
index.html gives Vue an empty container.
Vue fills that container with the app.
```

## `src/main.ts`

This is the entry point of the Vue app.

```ts
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
```

This file does three important things.

First, it creates the app:

```ts
const app = createApp(App)
```

This means:

```txt
Use App.vue as the root component of the application.
```

Second, it installs the router:

```ts
app.use(router)
```

This means:

```txt
Allow the app to use URL-based pages.
```

Third, it mounts the app:

```ts
app.mount('#app')
```

This means:

```txt
Render the Vue app inside the HTML element with id="app".
```

You usually do `createApp(...).mount(...)` only once in a Vue app.

## When Do You Need `createApp(...).mount(...)`?

Use this when you are starting a Vue application.

Example:

```ts
const app = createApp(App)
app.mount('#app')
```

You need this in:

```txt
src/main.ts
```

You do not need this inside normal components like:

```txt
src/views/HomeView.vue
src/components/ThemeMenu.vue
```

Those files are rendered by the Vue app that was already mounted in `main.ts`.

Mental model:

```txt
main.ts starts the whole app.
Components are pieces inside the app.
```

## `src/App.vue`

`App.vue` is the root component. It is the first Vue component rendered after `main.ts` starts the app.

In this project, `App.vue` contains:

```txt
Header
Navigation links
Theme menu
Main page area
RouterView
```

The most important part is:

```vue
<RouterView />
```

`<RouterView />` means:

```txt
Show the component for the current route here.
```

So if the URL is:

```txt
/
```

Vue Router shows:

```txt
HomeView.vue
```

If the URL is:

```txt
/other
```

Vue Router shows:

```txt
OtherView.vue
```

## Vue Router

Vue Router controls which page appears for each URL.

The router is created in:

```txt
src/router/index.ts
```

The page list is defined in:

```txt
src/router/routes.ts
```

Example route:

```ts
{
  path: '/other',
  name: 'other',
  component: OtherView,
}
```

This means:

```txt
When the user visits /other,
show OtherView.vue.
```

## Views And Components

A view is usually a page.

Examples:

```txt
src/views/HomeView.vue
src/views/OtherView.vue
```

A component is usually a reusable piece of UI.

Examples:

```txt
src/components/ThemeMenu.vue
```

Simple rule:

```txt
views = pages
components = reusable UI pieces
```

## How A Vue Component Works

Look at `HomeView.vue`.

It starts with:

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'

const title = 'About This Demo'
const tasks = ref<string[]>([])
const taskLoadError = ref('')
const newTask = ref('')

function addTask() {
  const task = newTask.value.trim()

  if (!task) return

  tasks.value.push(task)
  newTask.value = ''
}

async function loadTasks() {
  taskLoadError.value = ''

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')

    if (!response.ok) {
      throw new Error(`Failed to fetch tasks: ${response.status}`)
    }

    const todos: Array<{ title: string }> = await response.json()
    tasks.value = todos.map((todo) => todo.title)
  } catch (error) {
    taskLoadError.value = 'Unable to load tasks. Please try again later.'
    console.error(error)
  }
}

onMounted(() => {
  void loadTasks()
})
</script>
```

Then the template uses those values:

```vue
<template>
  <h1>{{ title }}</h1>

  <form v-on:submit.prevent="addTask">
    <input v-model="newTask" />
    <button type="submit">Add</button>
  </form>

  <ul>
    <li v-for="task in tasks" v-bind:key="task">
      {{ task }}
    </li>
  </ul>
</template>
```

The script contains the state and behavior.

The template displays the state and connects user actions to functions.

When the component mounts, `onMounted` runs `loadTasks`. The fetched task titles are saved into `tasks`, and Vue updates the list because `tasks` is reactive.

## Template Syntax

Vue templates look like HTML, but with extra Vue features.

### Text Interpolation

```vue
{{ title }}
```

This prints a JavaScript value into the HTML.

Example:

```ts
const title = 'About This Demo'
```

Then:

```vue
<h1>{{ title }}</h1>
```

Displays:

```txt
About This Demo
```

### `v-bind`

`v-bind` connects an HTML attribute to a JavaScript value.

Example:

```vue
<a v-bind:href="google_link">Open Google</a>
```

Short version:

```vue
<a :href="google_link">Open Google</a>
```

Use this when the value comes from JavaScript.

### `v-on`

`v-on` listens for browser events.

Example:

```vue
<button v-on:click="toggleStatus">Change Status</button>
```

Short version:

```vue
<button @click="toggleStatus">Change Status</button>
```

Use this when the user does something, like clicking or typing.

### `v-model`

`v-model` connects an input to a reactive value.

Example:

```vue
<input v-model="newTask" />
```

This means:

```txt
When the user types, update newTask.
When newTask changes, update the input.
```

This is called two-way binding.

### `v-if`, `v-else-if`, And `v-else`

These show different HTML depending on a condition.

Example:

```vue
<strong v-if="status === Status.ACTIVE">Active</strong>
<strong v-else-if="status === Status.PENDING">Pending</strong>
<strong v-else>Other</strong>
```

This means:

```txt
If status is ACTIVE, show Active.
Else if status is PENDING, show Pending.
Otherwise, show Other.
```

### `v-for`

`v-for` repeats HTML for each item in a list.

Example:

```vue
<li v-for="(task, index) in tasks" v-bind:key="index">
  {{ task }}
</li>
```

This means:

```txt
For each task in tasks, create one <li>.
```

The `key` helps Vue track each item when the list changes.

## Lifecycle Hooks

Lifecycle hooks let you run code at specific moments in a component's life.

This project uses `onMounted` in `HomeView.vue`:

```ts
import { onMounted } from 'vue'

onMounted(() => {
  void loadTasks()
})
```

`onMounted` runs after Vue has created the component and placed it on the page.

Use `onMounted` for work that should happen when the user first sees a component, such as:

```txt
Loading initial data
Reading browser-only APIs
Starting a timer or subscription
Focusing an input after it appears
```

In this project, `onMounted` calls `loadTasks`, which fetches task data from an API and stores the result in `tasks`.

Flow:

```txt
HomeView.vue is shown
  -> Vue mounts the component
  -> onMounted runs
  -> loadTasks fetches data
  -> tasks.value is updated
  -> Vue renders the task list
```

Important idea:

```txt
onMounted does not create the component.
It runs after Vue has already mounted the component.
```

## Reactivity

Reactivity means:

```txt
When data changes, the page updates automatically.
```

In Vue, `ref` creates reactive state.

Example:

```ts
const newTask = ref('')
```

To read or update a ref in JavaScript, use `.value`:

```ts
newTask.value = 'Learn Vue'
```

In the template, you do not need `.value`:

```vue
<p>{{ newTask }}</p>
```

Vue automatically unwraps refs in templates.

Mental model:

```txt
In <script>: newTask.value
In <template>: newTask
```

## Example: Adding A Task

Before the user adds anything, the page loads an initial task list:

```ts
onMounted(() => {
  void loadTasks()
})
```

When `loadTasks` updates `tasks.value`, Vue updates the list on screen.

The input is connected to `newTask`:

```vue
<input v-model="newTask" />
```

When the user submits the form, Vue runs `addTask`:

```vue
<form v-on:submit.prevent="addTask">
```

The function adds the new task:

```ts
function addTask() {
  const task = newTask.value.trim()

  if (!task) return

  tasks.value.push(task)
  newTask.value = ''
}
```

Flow:

```txt
User types in input
  -> v-model updates newTask
User clicks Add
  -> form submit runs addTask
addTask updates tasks
  -> Vue updates the list on screen
```

## Example: Editing A Task

The component stores which task is being edited:

```ts
const editingTaskIndex = ref<number | null>(null)
const editingTaskValue = ref('')
```

When the user clicks edit:

```ts
function editTask(index: number) {
  editingTaskIndex.value = index
  editingTaskValue.value = tasks.value[index] ?? ''
}
```

The template checks if a task is currently being edited:

```vue
<input v-if="editingTaskIndex === index" v-model="editingTaskValue" />
<span v-else>{{ task }}</span>
```

This means:

```txt
If this task is being edited, show an input.
Otherwise, show normal text.
```

## Imports

Vue files can import things from other files.

Example:

```ts
import { ref, onMounted } from 'vue'
import { Check, Pencil, X } from 'lucide-vue-next'
import { pageSectionClass, primaryButtonClass } from '@/lib/buttonStyles'
import { Status } from '@/lib/types'
```

These imports mean:

```txt
ref and onMounted come from Vue.
Check, Pencil, and X are icon components.
button style strings come from a local helper file.
Status comes from a local type file.
```

The `@` symbol means `src`.

So this:

```ts
import { Status } from '@/lib/types'
```

Means:

```ts
import { Status } from 'src/lib/types'
```

## Common Beginner Confusions

### Do I Need To Mount Every Component?

No.

Only the whole app is mounted:

```ts
createApp(App).mount('#app')
```

Normal components are imported, routed, or used inside templates.

### Why Does The Template See Variables From The Script?

Because this project uses:

```vue
<script setup>
```

With `<script setup>`, anything you define or import can be used directly in the template.

Example:

```vue
<script setup>
const message = 'Hello'
</script>

<template>
  <p>{{ message }}</p>
</template>
```

### Why Use `.value`?

Because `ref` wraps the real value.

In script:

```ts
const count = ref(0)
count.value++
```

In template:

```vue
{{ count }}
```

### When Should I Use `onMounted`?

Use `onMounted` when a component needs to do something after it appears on the page.

In this project, `HomeView.vue` uses it to load tasks:

```ts
onMounted(() => {
  void loadTasks()
})
```

This keeps the initial data loading close to the component that needs the data.

### What Is A Single-File Component?

A `.vue` file is called a Single-File Component because the component can keep its script, template, and styles in one file.

Example:

```txt
HomeView.vue
  -> script
  -> template
  -> optional styles
```

## How To Read This Project

If you are new to Vue, read the files in this order:

```txt
1. index.html
2. src/main.ts
3. src/App.vue
4. src/router/routes.ts
5. src/views/HomeView.vue
```

That order follows the same path the browser and Vue follow when the app starts.

## Beginner Checklist

When adding a new page:

```txt
1. Create a new file in src/views.
2. Add a route in src/router/routes.ts.
3. Add a RouterLink in App.vue if users should click to it.
```

When adding reusable UI:

```txt
1. Create a new file in src/components.
2. Import it into a view or another component.
3. Use it like an HTML tag in the template.
```

When adding interactive data:

```txt
1. Create state with ref.
2. Display it with {{ value }}.
3. Change it from a function.
4. Connect the function with @click, @submit, or another event.
```

## Final Mental Model

```txt
index.html gives Vue a place to live.
main.ts starts Vue.
App.vue is the root layout.
RouterView chooses the current page.
Views are pages.
Components are reusable pieces.
ref makes data reactive.
onMounted runs code after a component is mounted.
Directives like v-if, v-for, v-model, v-bind, and v-on connect data to the UI.
```
