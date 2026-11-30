<script setup lang="ts">
import { profile } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
defineProps<{ requestViaEmail?: boolean }>()
</script>

<template>
  <div class="cv-links">
    <template v-if="profile.cvUrl">
      <a :href="profile.cvUrl" class="text-link" target="_blank" rel="noopener noreferrer">
        View CV (PDF) <AppIcon name="arrow" :size="16" />
      </a>
      <a :href="profile.cvUrl" class="text-link" download>
        Download CV <AppIcon name="download" :size="16" />
      </a>
    </template>
    <a
      v-else-if="requestViaEmail"
      :href="`mailto:${profile.email}?subject=CV%20request`"
      class="text-link"
    >
      Request CV by email <AppIcon name="arrow" :size="16" />
    </a>
    <RouterLink v-else to="/#contact" class="text-link">
      Request CV <AppIcon name="arrow" :size="16" />
    </RouterLink>
  </div>
</template>
