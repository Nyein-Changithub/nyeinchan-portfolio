<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import AppIcon from './components/AppIcon.vue'
import { profile } from './data/portfolio'
</script>
<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" tabindex="-1"><RouterView /></main>
  <footer class="site-footer shell">
    <RouterLink class="footer-brand" to="/">nca<span>.</span></RouterLink>
    <p>Thoughtful code. Practical solutions.</p>
    <div class="footer-links">
      <a :href="profile.github" target="_blank" rel="noopener noreferrer"
        >GitHub <AppIcon name="arrow" :size="14" /></a
      ><a :href="`mailto:${profile.email}`">Email <AppIcon name="arrow" :size="14" /></a>
    </div>
    <span class="footer-copy">© {{ new Date().getFullYear() }} Nyein Chan Aung</span>
  </footer>
</template>
