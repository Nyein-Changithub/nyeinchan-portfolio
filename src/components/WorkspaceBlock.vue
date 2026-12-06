<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{
  width: number
  height: number
  depth: number
  x: number
  y: number
  z?: number
  kind?: string
}>()
const style = computed(() => ({
  '--block-width': `${props.width}px`,
  '--block-height': `${props.height}px`,
  '--block-depth': `${props.depth}px`,
  transform: `translate3d(${props.x}px, ${props.y}px, ${props.z ?? 0}px)`,
}))
</script>
<template>
  <div class="workspace-block" :class="kind" :style="style">
    <div class="block-face block-front"><slot /></div>
    <div class="block-face block-back"></div>
    <div class="block-face block-left"></div>
    <div class="block-face block-right"></div>
    <div class="block-face block-top"></div>
    <div class="block-face block-bottom"></div>
  </div>
</template>
