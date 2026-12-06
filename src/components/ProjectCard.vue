<script setup lang="ts">
import type { Project } from '../types/portfolio'
import { projectLabels } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
defineProps<{ project: Project; index: number }>()
</script>
<template>
  <article class="project-card">
    <div class="project-content">
      <div class="project-meta">
        <span class="project-kind">{{ projectLabels[project.type] }}</span>
        <span
          class="project-status"
          :class="{
            'is-current': project.status === 'Ongoing in CV' || project.status === 'Published',
          }"
          >{{ project.status }}</span
        >
      </div>
      <h3>{{ project.title }}</h3>
      <dl class="project-highlights">
        <div>
          <dt>My role</dt>
          <dd>{{ project.role }}</dd>
        </div>
      </dl>
      <ul class="project-bullets" aria-label="Key contributions">
        <li v-for="highlight in project.cardHighlights" :key="highlight">{{ highlight }}</li>
      </ul>
      <div class="tag-list" aria-label="Technologies">
        <span v-for="tech in project.stack.slice(0, 5)" :key="tech">{{ tech }}</span>
      </div>
      <div class="project-bottom">
        <RouterLink
          :to="`/work/${project.slug}`"
          class="text-link"
          :aria-label="`Read case study: ${project.title}`"
          >Read case study <AppIcon name="right" :size="17"
        /></RouterLink>
        <details class="project-disclosure">
          <summary>
            {{ project.type === 'professional' ? 'Confidentiality note' : 'About this project' }}
          </summary>
          <p>{{ project.disclosure }}</p>
        </details>
      </div>
    </div>
  </article>
</template>
