<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import ThemeMenu from './components/ThemeMenu.vue'
</script>

<template>
  <header class="site-header">
    <div
      class="mx-auto flex w-full max-w-6xl flex-col items-start gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
    >
      <RouterLink class="brand-link" to="/">Vue Fundamentals Demo</RouterLink>

      <div class="flex min-w-0 flex-wrap items-start gap-2 sm:items-center sm:justify-end">
        <nav
          class="flex flex-wrap items-center justify-start gap-1.5 sm:justify-end"
          aria-label="Main navigation"
        >
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/other">Other</RouterLink>
        </nav>

        <ThemeMenu />
      </div>
    </div>
  </header>

  <main
    class="flex w-full justify-center px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-14"
    aria-label="Page content"
  >
    <RouterView />
  </main>
</template>

<style scoped src="./App.css"></style>
