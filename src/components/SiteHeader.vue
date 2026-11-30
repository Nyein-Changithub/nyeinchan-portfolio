<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { profile } from '../data/portfolio'
const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
const links = [
  { label: 'Work', to: '/work' },
  { label: 'Expertise', to: '/#expertise' },
  { label: 'Approach', to: '/#approach' },
  { label: 'Experience', to: '/#experience' },
]
</script>
<template>
  <header class="site-header" @keydown.esc="open = false">
    <div class="shell header-inner">
      <RouterLink to="/" class="wordmark" aria-label="Nyein Chan Aung — home"
        >nca<span>.</span><span class="wordmark-caption">DEVELOPER PORTFOLIO</span></RouterLink
      >
      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          :class="{ 'nav-current': link.to === '/work' && route.path.startsWith('/work') }"
          >{{ link.label }}</RouterLink
        >
      </nav>
      <RouterLink to="/#contact" class="header-contact"
        >Let's talk <AppIcon name="arrow" :size="16"
      /></RouterLink>
      <button
        class="mobile-toggle"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'menu'" :size="22" />
      </button>
    </div>
    <nav v-if="open" id="mobile-navigation" class="mobile-nav shell" aria-label="Mobile navigation">
      <RouterLink v-for="link in links" :key="link.label" :to="link.to"
        >{{ link.label }}<AppIcon name="arrow"
      /></RouterLink>
      <a :href="profile.github" target="_blank" rel="noopener noreferrer"
        >GitHub <AppIcon name="github"
      /></a>
    </nav>
  </header>
</template>
