<script setup lang="ts">
import { ref, watch } from 'vue'
import { profile } from '../data/portfolio'
defineProps<{ featured?: boolean }>()
const failed = ref(false)
watch(
  () => profile.portraitUrl,
  () => {
    failed.value = false
  },
)
</script>
<template>
  <div class="developer-identity" :class="{ 'portrait-featured': featured }">
    <div class="developer-portrait">
      <img
        v-if="profile.portraitUrl && !failed"
        :src="profile.portraitUrl"
        :alt="`Portrait of ${profile.name}`"
        :width="featured ? 400 : 88"
        :height="featured ? 400 : 88"
        fetchpriority="high"
        decoding="async"
        @error="failed = true"
      />
      <span v-else class="portrait-initials" role="img" :aria-label="`${profile.name} initials`"
        >NCA<span aria-hidden="true">.</span></span
      >
    </div>
    <p>
      <strong>{{
        featured ? profile.name : 'Software for real business workflows'
      }}</strong><span>{{
        featured ? 'Backend & mobile development' : 'Production experience since 2025'
      }}</span>
    </p>
  </div>
</template>
