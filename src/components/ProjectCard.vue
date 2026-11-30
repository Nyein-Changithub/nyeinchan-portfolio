<script setup lang="ts">
import type { Project } from '../types/portfolio'
import AppIcon from './AppIcon.vue'
import SystemSketch from './SystemSketch.vue'
defineProps<{ project: Project; index: number; featured?: boolean }>()
</script>
<template>
  <article class="project-card" :class="{ 'project-featured': featured }">
    <RouterLink
      :to="`/work/${project.slug}`"
      class="project-visual"
      tabindex="-1"
      aria-hidden="true"
      ><SystemSketch compact :variant="project.visual" /><span class="project-number">{{
        String(index + 1).padStart(2, '0')
      }}</span></RouterLink
    >
    <div class="project-content">
      <div class="project-meta">
        <span>{{ project.domain }}</span><span
          class="project-status"
          :class="{ 'is-planned': project.type === 'demo' }"
          >{{ project.type === 'demo' ? 'Planned · not built' : project.status }}</span
        >
      </div>
      <h3>
        <RouterLink :to="`/work/${project.slug}`"
          >{{ project.title }}<AppIcon name="arrow" :size="22"
        /></RouterLink>
      </h3>
      <p>{{ project.summary }}</p>
      <div class="tag-list">
        <span v-for="tech in project.stack.slice(0, 4)" :key="tech">{{ tech }}</span>
      </div>
      <RouterLink :to="`/work/${project.slug}`" class="text-link"
        >{{ project.type === 'demo' ? 'Explore the plan' : 'Read case study'
        }}<AppIcon name="right" :size="17"
      /></RouterLink>
    </div>
  </article>
</template>
