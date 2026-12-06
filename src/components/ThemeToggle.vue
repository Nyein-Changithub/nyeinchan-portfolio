<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { usePortfolioTheme } from '../composables/theme'
const { theme, toggleTheme } = usePortfolioTheme()
const label = computed(() => `Switch to ${theme.value === 'dark' ? 'light' : 'dark'} theme`)
</script>
<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <AppIcon :name="theme === 'dark' ? 'moon' : 'sun'" :size="20" />
  </button>
</template>
