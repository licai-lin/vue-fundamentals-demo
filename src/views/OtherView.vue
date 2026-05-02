<script setup lang="ts">
import { pageSectionClass } from '@/lib/buttonStyles'
import TheWelcome from '../components/TheWelcome.vue'
</script>

<template>
  <section v-bind:class="pageSectionClass">
    <div class="grid max-w-3xl justify-items-center gap-3">
      <p
        class="text-xs font-bold tracking-[0.08em] text-[var(--color-accent)] uppercase sm:text-sm"
      >
        Vue Fundamentals Demo
      </p>
      <h1
        class="text-[clamp(2rem,7vw,4.25rem)] leading-[0.98] font-extrabold tracking-normal text-[var(--nav-strong)]"
      >
        Learn how a Vue app is put together.
      </h1>
      <p class="max-w-2xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
        This page collects the starter building blocks behind the demo, including components,
        routing, tooling, and resources that help new Vue developers understand the project.
      </p>
    </div>

    <div class="grid w-full max-w-3xl min-w-0 gap-4 text-left" aria-label="Getting started">
      <TheWelcome />
    </div>
  </section>
</template>
