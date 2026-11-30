<script setup lang="ts">
import { profile } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
import { ref } from 'vue'
defineProps<{ requestViaEmail?: boolean }>()
const feedback = ref('')
</script>

<template>
  <div class="cv-links">
    <template v-if="profile.cvUrl">
      <a
        :href="profile.cvUrl"
        class="text-link"
        target="_blank"
        rel="noopener noreferrer"
        @click="feedback = 'CV requested in a new tab. If it did not open, use Download CV.'"
      >
        View CV (PDF) <AppIcon name="arrow" :size="16" />
      </a>
      <a
        :href="profile.cvUrl"
        class="text-link"
        download
        @click="feedback = 'CV download requested. Check your browser downloads, or use View CV.'"
      >
        Download CV <AppIcon name="download" :size="16" />
      </a>
    </template>
    <a
      v-else-if="requestViaEmail"
      :href="`mailto:${profile.email}?subject=CV%20request`"
      class="text-link"
      @click="
        feedback =
          'Email app requested for a CV enquiry. If no app opens, use Copy email or Open Gmail below.'
      "
    >
      Request CV by email <AppIcon name="arrow" :size="16" />
    </a>
    <RouterLink v-else to="/#contact" class="text-link">
      Request CV <AppIcon name="arrow" :size="16" />
    </RouterLink>
    <p class="cv-feedback" role="status" aria-live="polite">{{ feedback }}</p>
  </div>
</template>
