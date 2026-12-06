<script setup lang="ts">
import type { Project } from '../types/portfolio'
import { projectLabels } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
import ProjectVisual from './ProjectVisual.vue'
import DemoCredentials from './DemoCredentials.vue'
defineProps<{ project: Project; index: number }>()
</script>
<template>
  <article class="project-card compact-project" data-depth>
    <ProjectVisual :variant="project.visual" compact />
    <div class="compact-project-body">
      <p class="compact-project-type">
        {{ projectLabels[project.type]
        }}<span v-if="project.status === 'Ongoing in CV'"> · Ongoing in CV</span>
      </p>
      <p v-if="project.independentKind" class="compact-project-kind">
        {{ project.independentKind }}
      </p>
      <h3>{{ project.title }}</h3>
      <p class="compact-project-description">{{ project.summary }}</p>
      <div class="tag-list" aria-label="Technologies">
        <span v-for="tech in project.stack.slice(0, 4)" :key="tech">{{ tech }}</span>
      </div>
      <div class="compact-project-actions">
        <RouterLink
          :to="`/work/${project.slug}`"
          class="text-link"
          :aria-label="`Read case study: ${project.title}`"
          >Case study <AppIcon name="arrow" :size="16"
        /></RouterLink>
        <a
          v-if="project.type === 'independent' && project.liveDemo"
          :href="project.liveDemo"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
          >Live demo <AppIcon name="external" :size="15"
        /></a>
        <a
          v-if="project.type === 'independent' && project.resource"
          :href="project.resource.url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
          >{{ project.resource.label }} <AppIcon name="external" :size="15"
        /></a>
        <a
          v-if="project.type === 'independent' && project.repository"
          :href="project.repository"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
          :aria-label="`GitHub source: ${project.title}`"
          >GitHub <AppIcon name="github" :size="15"
        /></a>
      </div>
      <DemoCredentials v-if="project.demoAccess" :access="project.demoAccess" />
      <details class="compact-project-scope">
        <summary>Role &amp; scope</summary>
        <p><strong>My role:</strong> {{ project.role }}</p>
        <p>{{ project.disclosure }}</p>
        <p v-if="project.resource">{{ project.resource.note }}</p>
      </details>
    </div>
  </article>
</template>
