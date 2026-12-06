<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../types/portfolio'
import AppIcon from './AppIcon.vue'
const props = defineProps<{ projects: Project[] }>()
const selectedSlug = ref(props.projects[0]?.slug ?? '')
const selected = computed(
  () => props.projects.find((project) => project.slug === selectedSlug.value) ?? props.projects[0],
)
</script>

<template>
  <aside v-if="selected" class="contribution-preview" aria-labelledby="preview-heading">
    <div class="preview-topline">
      <span class="preview-indicator" aria-hidden="true"></span>
      <h2 id="preview-heading">Work at a glance</h2>
      <AppIcon name="layers" :size="18" />
    </div>
    <div class="preview-switcher" role="group" aria-label="Choose a professional contribution">
      <button
        v-for="project in projects"
        :key="project.slug"
        type="button"
        :aria-pressed="selected.slug === project.slug"
        aria-controls="contribution-preview-content"
        @click="selectedSlug = project.slug"
      >
        {{ project.domain }}
      </button>
    </div>
    <div id="contribution-preview-content" class="preview-content" aria-live="polite">
      <p class="preview-provenance">Professional Contribution</p>
      <h3>{{ selected.title }}</h3>
      <ul>
        <li v-for="item in selected.cardHighlights.slice(0, 2)" :key="item">
          <AppIcon name="check" :size="16" />{{ item }}
        </li>
      </ul>
      <div class="tag-list">
        <span v-for="tech in selected.stack.slice(0, 4)" :key="tech">{{ tech }}</span>
      </div>
      <RouterLink :to="`/work/${selected.slug}`" class="text-link"
        >Read the contribution <AppIcon name="arrow" :size="17"
      /></RouterLink>
    </div>
    <p class="preview-footnote">Anonymized, CV-based contribution.</p>
  </aside>
</template>
