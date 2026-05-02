<script setup lang="ts">
import { Check, Pencil, X } from 'lucide-vue-next'
import { ref, onMounted } from 'vue'
import { pageSectionClass, primaryButtonClass } from '@/lib/buttonStyles'
import { Status } from '@/lib/types'

const title = 'About This Demo'
const description =
  'A hands-on Vue demo for adding, editing, and removing tasks while exploring reactive state updates through a simple status workflow.'

const status = ref(Status.ACTIVE)
const tasks = ref<string[]>([])
const taskLoadError = ref('')
const newTask = ref('')
const editingTaskIndex = ref<number | null>(null)
const editingTaskValue = ref('')
const google_link = 'https://google.com'

function toggleStatus() {
  switch (status.value) {
    case Status.ACTIVE:
      status.value = Status.PENDING
      break
    case Status.PENDING:
      status.value = Status.INACTIVE
      break
    case Status.INACTIVE:
      status.value = Status.ACTIVE
      break
  }
}

function addTask() {
  const task = newTask.value.trim()

  if (!task) return

  tasks.value.push(task)
  newTask.value = ''
}

function deleteTask(index: number) {
  tasks.value.splice(index, 1)

  if (editingTaskIndex.value === index) {
    editingTaskIndex.value = null
    editingTaskValue.value = ''
  }
}

function cancelTaskEdit() {
  editingTaskIndex.value = null
  editingTaskValue.value = ''
}

function editTask(index: number) {
  editingTaskIndex.value = index
  editingTaskValue.value = tasks.value[index] ?? ''
}

function confirmTaskEdit(index: number) {
  const task = editingTaskValue.value.trim()

  if (task) {
    tasks.value[index] = task
  }

  editingTaskIndex.value = null
  editingTaskValue.value = ''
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

<template>
  <section v-bind:class="pageSectionClass">
    <div class="grid max-w-3xl justify-items-center gap-3">
      <h1
        class="text-[clamp(2rem,7vw,4.25rem)] leading-[0.98] font-extrabold tracking-normal text-[var(--nav-strong)]"
      >
        {{ title }}
      </h1>
      <p class="max-w-2xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
        {{ description }}
      </p>
    </div>

    <div
      class="grid w-full max-w-2xl min-w-0 gap-6 rounded-lg border border-[var(--nav-border)] bg-[var(--surface)] p-4 text-left sm:p-6"
    >
      <div
        class="flex w-full flex-col gap-2 border-b border-[var(--nav-border)] pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <span class="text-xs font-bold tracking-[0.08em] text-[var(--color-text-muted)] uppercase">
          Status
        </span>
        <strong
          v-if="status === Status.ACTIVE"
          class="text-base font-extrabold text-[var(--nav-strong)]"
        >
          Active
        </strong>
        <strong
          v-else-if="status === Status.PENDING"
          class="text-base font-extrabold text-[var(--nav-strong)]"
        >
          Pending
        </strong>
        <strong v-else class="text-base font-extrabold text-[var(--nav-strong)]">Other</strong>
      </div>

      <div class="grid w-full gap-3">
        <h2 class="text-xl leading-tight font-extrabold text-[var(--nav-strong)]">Tasks</h2>
        <p v-if="taskLoadError" class="text-sm font-semibold text-red-600">
          {{ taskLoadError }}
        </p>
        <form class="flex w-full min-w-0 gap-2" v-on:submit.prevent="addTask">
          <input
            v-model="newTask"
            type="text"
            placeholder="Add a task"
            class="min-w-0 flex-1 rounded-lg border border-[var(--nav-border)] bg-white px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
          />
          <button type="submit" v-bind:class="primaryButtonClass">Add</button>
        </form>
        <ul class="grid w-full list-none gap-3 p-0">
          <li
            v-for="(task, index) in tasks"
            v-bind:key="index"
            class="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[var(--nav-border)] px-4 py-3 text-[var(--color-text)]"
          >
            <input
              v-if="editingTaskIndex === index"
              v-model="editingTaskValue"
              type="text"
              class="min-w-0 flex-1 rounded-lg border border-[var(--nav-border)] bg-white px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
              v-on:keyup.enter="confirmTaskEdit(index)"
            />
            <span v-else class="min-w-0 flex-1 break-words">{{ task }}</span>
            <div class="flex shrink-0 items-center gap-1">
              <button
                v-if="editingTaskIndex === index"
                type="button"
                aria-label="Confirm task edit"
                class="grid size-8 place-items-center rounded-full text-lg leading-none text-[var(--color-text-muted)] hover:bg-[var(--nav-border)] hover:text-[var(--nav-strong)]"
                v-on:click="confirmTaskEdit(index)"
              >
                <Check class="size-4" aria-hidden="true" />
              </button>
              <button
                v-else
                type="button"
                aria-label="Edit task"
                class="grid size-8 place-items-center rounded-full text-lg leading-none text-[var(--color-text-muted)] hover:bg-[var(--nav-border)] hover:text-[var(--nav-strong)]"
                v-on:click="editTask(index)"
              >
                <Pencil class="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                v-bind:aria-label="editingTaskIndex === index ? 'Cancel task edit' : 'Delete task'"
                class="grid size-8 place-items-center rounded-full text-xl leading-none text-[var(--color-text-muted)] hover:bg-[var(--nav-border)] hover:text-[var(--nav-strong)]"
                v-on:click="editingTaskIndex === index ? cancelTaskEdit() : deleteTask(index)"
              >
                <X class="size-4" aria-hidden="true" />
              </button>
            </div>
          </li>
        </ul>
      </div>

      <div class="grid w-full gap-3">
        <a v-bind:href="google_link" target="_brank">Open page Goolge.com</a>
      </div>

      <div class="grid w-full gap-3">
        <button v-on:click="toggleStatus" v-bind:class="primaryButtonClass">Change Status</button>
      </div>
    </div>
  </section>
</template>
