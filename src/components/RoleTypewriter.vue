<script setup lang="ts">
import { ref } from 'vue'
import { developerRoles, useRoleTypewriter } from '../composables/roleTypewriter'
const root = ref<HTMLElement | null>(null)
const { text, role, running } = useRoleTypewriter(root)
</script>
<template>
  <div ref="root" class="role-typewriter" :class="{ 'is-running': running }">
    <span class="role-typewriter-label">Roles &amp; interests</span>
    <span class="sr-only"
      >Full Stack Developer, Backend Developer, Frontend Developer, Mobile Developer. Generative AI
      Developer is an area of interest.</span
    >
    <span class="role-typewriter-line" aria-hidden="true"
      ><span class="role-typewriter-text">{{ text }}</span
      ><span class="role-typewriter-caret">|</span
      ><small v-if="role.interest" class="role-interest">Interest</small></span
    >
    <noscript
      ><span>{{ developerRoles.map((item) => item.title).join(' · ') }}</span></noscript
    >
  </div>
</template>
