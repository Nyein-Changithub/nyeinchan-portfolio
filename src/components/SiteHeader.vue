<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'
import ThemeToggle from './ThemeToggle.vue'
import { profile } from '../data/portfolio'
import {
  navigationItems,
  useActiveNavigation,
  type NavigationSection,
} from '../composables/activeNavigation'
const open = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const route = useRoute()
const { activeSection, activateSection } = useActiveNavigation()
function closeMenu() {
  if (!open.value) return
  open.value = false
  menuButton.value?.focus()
}
watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
const links = navigationItems
async function followSection(
  event: MouseEvent,
  id: NavigationSection,
  navigate: (event: MouseEvent) => unknown,
) {
  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
    activateSection(id)
    if (route.path === '/' && route.hash === `#${id}`) {
      event.preventDefault()
      closeMenu()
      await nextTick()
      const element = document.getElementById(id)
      if (element) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + element.getBoundingClientRect().top - 100),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        })
      }
      return
    }
  }
  void navigate(event)
}
</script>
<template>
  <header class="site-header" @keydown.esc="closeMenu">
    <div class="shell header-inner">
      <RouterLink to="/" class="wordmark" aria-label="Nyein Chan Aung — home"
        ><span class="brand-mark" aria-hidden="true">nca<span>.</span></span
        ><span class="brand-name">{{ profile.name }}</span></RouterLink
      >
      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink
          v-for="link in links"
          :key="link.id"
          :to="link.to"
          custom
          v-slot="{ href, navigate }"
        >
          <a
            :href="href"
            :class="{ 'nav-current': activeSection === link.id }"
            :aria-current="
              activeSection === link.id ? (route.path === '/' ? 'location' : 'page') : undefined
            "
            @click="followSection($event, link.id, navigate)"
            >{{ link.label }}</a
          >
        </RouterLink>
      </nav>
      <ThemeToggle />
      <a
        v-if="profile.cvUrl"
        :href="profile.cvUrl"
        class="header-contact"
        aria-label="Download CV"
        title="Download CV"
        download
        ><span class="header-cv-label">Download CV</span> <AppIcon name="download" :size="15"
      /></a>
      <a
        v-else
        :href="`mailto:${profile.email}?subject=CV%20request`"
        class="header-contact"
        aria-label="Request CV"
        title="Request CV"
        ><span class="header-cv-label">Request CV</span><AppIcon name="mail" :size="15"
      /></a>
      <button
        ref="menuButton"
        class="mobile-toggle"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'menu'" :size="22" />
      </button>
    </div>
    <nav
      v-show="open"
      id="mobile-navigation"
      class="mobile-nav shell"
      aria-label="Mobile navigation"
    >
      <RouterLink
        v-for="link in links"
        :key="link.id"
        :to="link.to"
        custom
        v-slot="{ href, navigate }"
      >
        <a
          :href="href"
          :class="{ 'nav-current': activeSection === link.id }"
          :aria-current="
            activeSection === link.id ? (route.path === '/' ? 'location' : 'page') : undefined
          "
          @click="followSection($event, link.id, navigate)"
          >{{ link.label }}<AppIcon name="arrow"
        /></a>
      </RouterLink>
      <a :href="profile.github" target="_blank" rel="noopener noreferrer"
        >GitHub <AppIcon name="github"
      /></a>
    </nav>
  </header>
</template>
