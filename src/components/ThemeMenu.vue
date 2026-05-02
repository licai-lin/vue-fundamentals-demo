<script setup lang="ts">
import { onMounted, ref } from 'vue'

type ThemePreference = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'theme-preference'
const theme = ref<ThemePreference>('system')

function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

function getStoredThemePreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system'
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY)
  return isThemePreference(savedTheme) ? savedTheme : 'system'
}

function applyTheme(nextTheme: ThemePreference) {
  const root = document.documentElement

  if (nextTheme === 'system') {
    root.removeAttribute('data-theme')
  } else {
    root.setAttribute('data-theme', nextTheme)
  }
}

function handleThemeChange(event: Event) {
  const nextTheme = (event.target as HTMLSelectElement).value

  if (!isThemePreference(nextTheme)) {
    return
  }

  theme.value = nextTheme
  localStorage.setItem(STORAGE_KEY, nextTheme)
  applyTheme(nextTheme)
}

onMounted(() => {
  theme.value = getStoredThemePreference()
  applyTheme(theme.value)
})
</script>

<template>
  <label class="theme-menu">
    <span>Theme</span>
    <select aria-label="Theme" :value="theme" @change="handleThemeChange">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </label>
</template>

<style scoped>
.theme-menu {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--nav-text);
  padding: 0.4rem 0.625rem;
}

.theme-menu span {
  color: var(--nav-muted);
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
}

.theme-menu select {
  min-width: 5.25rem;
  border: 0;
  background: transparent;
  color: var(--nav-strong);
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  outline: none;
}

.theme-menu select:focus-visible {
  outline: 2px solid var(--nav-strong);
  outline-offset: 3px;
}
</style>
