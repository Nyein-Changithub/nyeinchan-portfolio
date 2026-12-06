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
    <button
      type="button"
      class="site-motion-control"
      :disabled="reduced"
      :aria-pressed="paused"
      @click="toggleMotion"
    >
      <span class="motion-status-dot" aria-hidden="true"></span
      >{{ reduced ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion' }}
    </button>
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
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
