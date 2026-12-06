<script setup lang="ts">
defineProps<{ number: string; eyebrow: string; title: string; description?: string }>()
</script>
<template>
  <div class="section-heading">
    <p class="eyebrow">
      <span class="section-number" aria-hidden="true">{{ number }}</span> {{ eyebrow }}
    </p>
    <h2>{{ title }}</h2>
    <p v-if="description" class="section-description">{{ description }}</p>
  </div>
</template>
