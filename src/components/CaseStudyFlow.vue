<script setup lang="ts">
import type { Project } from '../types/portfolio'
defineProps<{ flow: NonNullable<Project['flow']> }>()
</script>

<template>
  <figure class="case-flow">
    <figcaption>{{ flow.caption }}</figcaption>
    <ol
      class="case-flow-steps"
      :style="{ '--flow-columns': flow.steps.length }"
      aria-label="Simplified workflow"
    >
      <li v-for="(step, index) in flow.steps" :key="step.title">
        <span class="case-flow-number" aria-hidden="true">{{ index + 1 }}</span>
        <strong>{{ step.title }}</strong>
        <p>{{ step.detail }}</p>
      </li>
    </ol>
    <div v-if="flow.supporting.length" class="case-flow-support">
      <p class="eyebrow">Supporting capabilities</p>
      <ul>
        <li v-for="item in flow.supporting" :key="item.title">
          <strong>{{ item.title }}</strong><span>{{ item.detail }}</span>
        </li>
      </ul>
    </div>
  </figure>
</template>
