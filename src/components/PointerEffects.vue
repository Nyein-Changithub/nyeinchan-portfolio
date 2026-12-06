<script setup lang="ts">
import { ref } from 'vue'
import { usePointerEffects } from '../composables/pointerEffects'
const root = ref<HTMLElement | null>(null)
const { visible, engaged, pressed, ripple } = usePointerEffects(root)
</script>
<template>
  <div
    ref="root"
    class="pointer-effects"
    :class="{ 'is-visible': visible, 'is-engaged': engaged, 'is-pressed': pressed }"
    aria-hidden="true"
  >
    <span class="pointer-ring"></span><span class="pointer-dot"></span>
    <span
      v-if="ripple"
      :key="ripple.id"
      class="pointer-ripple"
      :style="{ left: `${ripple.x}px`, top: `${ripple.y}px` }"
    ></span>
  </div>
</template>
