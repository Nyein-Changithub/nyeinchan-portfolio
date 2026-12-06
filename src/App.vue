<script setup lang="ts">
import { provide, ref } from 'vue'
import { providePortfolioTheme } from './composables/theme'
import { motionKey } from './composables/motionContext'
import PortfolioAtmosphere from './components/PortfolioAtmosphere.vue'
import PointerEffects from './components/PointerEffects.vue'
import { useSpatialMotion } from './composables/spatialMotion'
import SiteHeader from './components/SiteHeader.vue'
import AppIcon from './components/AppIcon.vue'
import { profile } from './data/portfolio'
providePortfolioTheme()
const spatialRoot = ref<HTMLElement | null>(null)
const { active, paused, reduced, toggleMotion, onPointerMove, onPointerLeave } =
  useSpatialMotion(spatialRoot)
provide(motionKey, active)
</script>
<template>
  <div
    ref="spatialRoot"
    class="portfolio-shell"
    :data-motion="active ? 'on' : 'off'"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <PortfolioAtmosphere />
    <PointerEffects />
    <div class="assistant-placeholder" role="note" aria-label="AI Assistant — coming soon">
      <AppIcon name="bot" :size="20" /><span>AI Assistant<small>Coming soon</small></span>
    </div>
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader :paused="paused" :reduced="reduced" @toggle-motion="toggleMotion" />
    <main id="main" tabindex="-1"><RouterView /></main>
    <footer class="footer-surface">
      <div class="site-footer shell">
        <RouterLink class="footer-brand" to="/">nca<span>.</span></RouterLink>
        <p>Thoughtful code. Practical solutions.</p>
        <div class="footer-links">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer"
            >GitHub <AppIcon name="arrow" :size="14" /></a
          ><a :href="`mailto:${profile.email}`">Email <AppIcon name="arrow" :size="14" /></a>
        </div>
        <span class="footer-copy">© {{ new Date().getFullYear() }} Nyein Chan Aung</span>
      </div>
    </footer>
  </div>
</template>
