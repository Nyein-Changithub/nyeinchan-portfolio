<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectFilters from '../components/ProjectFilters.vue'
import ProjectCard from '../components/ProjectCard.vue'
import AppIcon from '../components/AppIcon.vue'
import { publicProjects } from '../data/portfolio'
import {
  filterProjects,
  normalizeCategory,
  normalizeType,
  type CategoryFilter,
  type TypeFilter,
} from '../composables/projectFilters'
const route = useRoute()
const router = useRouter()
const category = computed(() => normalizeCategory(route.query.category))
const type = computed(() => normalizeType(route.query.type))
const filtered = computed(() => filterProjects(publicProjects, category.value, type.value))
function updateFilter(key: 'category' | 'type', value: CategoryFilter | TypeFilter) {
  const nextCategory = key === 'category' ? normalizeCategory(value) : category.value
  const nextType = key === 'type' ? normalizeType(value) : type.value
  router.replace({
    path: '/work',
    query: {
      category: nextCategory === 'all' ? undefined : nextCategory,
      type: nextType === 'all' ? undefined : nextType,
    },
  })
}
</script>
<template>
  <section class="shell page-heading">
    <RouterLink to="/" class="back-link"><AppIcon name="left" :size="16" />Back to home</RouterLink>
    <p class="eyebrow">Work · Professional contributions &amp; independent work</p>
    <h1>Selected work</h1>
    <p>
      Anonymized professional contributions across APIs, business workflows, and production
      maintenance. Independent Vue.js work is demonstrated through this portfolio.
    </p>
  </section>
  <section class="shell work-list">
    <ProjectFilters
      :category="category"
      :type="type"
      show-type
      @category="updateFilter('category', $event)"
      @type="updateFilter('type', $event)"
    />
    <div class="results-line" role="status">
      {{ filtered.length }} {{ filtered.length === 1 ? 'project' : 'projects'
      }}<span>Professional contributions and independent work are labeled separately.</span>
    </div>
    <div v-if="filtered.length" class="project-grid archive-grid">
      <ProjectCard
        v-for="(project, index) in filtered"
        :key="project.slug"
        :project="project"
        :index="index"
      />
    </div>
    <div v-else class="empty-state">
      <AppIcon name="layers" :size="35" />
      <h2>No projects in this combination.</h2>
      <p>Try a different category or show all project types.</p>
      <button class="button button-dark" @click="router.replace('/work')">
        Reset filters <AppIcon name="right" />
      </button>
    </div>
    <div class="work-bottom">
      <p>Looking for something specific?</p>
      <RouterLink to="/#contact" class="text-link"
        >Let's talk about it <AppIcon name="arrow"
      /></RouterLink>
    </div>
  </section>
</template>
