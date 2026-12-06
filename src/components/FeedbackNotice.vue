<script setup lang="ts">
import AppIcon from './AppIcon.vue'
defineProps<{ message: string }>()
defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div class="feedback-notice" role="status" aria-live="polite">
    <template v-if="message">
      <span>{{ message }}</span>
      <button
        type="button"
        class="feedback-dismiss"
        aria-label="Dismiss message"
        @click="$emit('dismiss')"
      >
        <AppIcon name="close" :size="18" />
      </button>
    </template>
  </div>
</template>
