<script setup lang="ts">
import type { CategoryFilter, TypeFilter } from '../composables/projectFilters'
defineProps<{ category: CategoryFilter; type: TypeFilter; showType?: boolean }>()
defineEmits<{ category: [value: CategoryFilter]; type: [value: TypeFilter] }>()
const options: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'backend', label: 'Backend & APIs' },
  { value: 'frontend', label: 'Frontend / Vue.js' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'integrations', label: 'Integrations' },
]
</script>
<template>
  <div class="filter-bar">
    <div class="filter-options" role="group" aria-label="Filter by engineering category">
      <button
        v-for="option in options"
        :key="option.value"
        :aria-pressed="category === option.value"
        :class="{ active: category === option.value }"
        @click="$emit('category', option.value)"
      >
        {{ option.label }}
      </button>
    </div>
    <label v-if="showType" class="type-filter"
      >Show
      <select
        :value="type"
        @change="$emit('type', ($event.target as HTMLSelectElement).value as TypeFilter)"
      >
        <option value="all">All project types</option>
        <option value="professional">Professional Contribution</option>
        <option value="independent">Independent Portfolio Project</option>
      </select></label
    >
  </div>
</template>
