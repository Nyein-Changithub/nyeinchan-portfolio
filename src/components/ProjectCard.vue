<script setup lang="ts">
import type { Project } from '../types/portfolio'
import { projectLabels } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
defineProps<{ project: Project; index: number; featured?: boolean }>()
</script>
<template>
  <article class="project-card" :class="{ 'project-featured': featured }">
    <div class="project-card-heading">
      <div class="project-domain">
        <span class="project-index" aria-hidden="true">{{
          String(index + 1).padStart(2, '0')
        }}</span><span>{{ project.domain }}</span
        ><span class="project-kind">{{ projectLabels[project.type] }}</span>
      </div>
      <span
        class="project-status"
        :class="{
          'is-current': project.status === 'Ongoing in CV' || project.status === 'Published',
        }"
        >{{ project.status }}</span
      >
    </div>
    <div class="project-content">
      <div class="project-story">
        <h3>{{ project.title }}</h3>
        <p v-if="featured" class="project-summary">{{ project.summary }}</p>
        <dl class="project-highlights">
          <div>
            <dt>My role</dt>
            <dd>{{ project.role }}</dd>
          </div>
        </dl>
      </div>
      <div class="project-scope">
        <p class="eyebrow">Selected contributions</p>
        <ul class="project-bullets" aria-label="Key contributions">
          <li
            v-for="highlight in project.cardHighlights.slice(0, featured ? 3 : 2)"
            :key="highlight"
          >
            {{ highlight }}
          </li>
        </ul>
      </div>
      <div class="tag-list" aria-label="Technologies">
        <span v-for="tech in project.stack.slice(0, 5)" :key="tech">{{ tech }}</span>
      </div>
      <div class="project-bottom">
        <RouterLink
          :to="`/work/${project.slug}`"
          class="text-link"
          :aria-label="`Read case study: ${project.title}`"
          >Read case study <AppIcon name="arrow" :size="17"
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
