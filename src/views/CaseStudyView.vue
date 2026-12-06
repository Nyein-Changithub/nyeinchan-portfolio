<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import ProjectVisual from '../components/ProjectVisual.vue'
import CaseStudyFlow from '../components/CaseStudyFlow.vue'
import DemoCredentials from '../components/DemoCredentials.vue'
import NotFoundView from './NotFoundView.vue'
import { projectLabels, publicProjects } from '../data/portfolio'
import { caseStudySections, useCaseStudyNavigation } from '../composables/caseStudyNavigation'
const route = useRoute()
const { activeSection, activateSection } = useCaseStudyNavigation()
const project = computed(() => publicProjects.find((item) => item.slug === route.params.slug))
const nextProject = computed(() => {
  const index = publicProjects.findIndex((item) => item.slug === route.params.slug)
  return publicProjects[(index + 1) % publicProjects.length]
})
watch(
  project,
  (value) => {
    document.title = value
      ? `${value.title} · Nyein Chan Aung`
      : 'Case study not found · Nyein Chan Aung'
  },
  { immediate: true },
)
</script>

<template>
  <NotFoundView v-if="!project" />
  <template v-else>
    <section class="shell case-header">
      <RouterLink to="/work" class="back-link"
        ><AppIcon name="left" :size="16" />All work</RouterLink
      >
      <p class="eyebrow">{{ project.domain }} <span>/</span> {{ projectLabels[project.type] }}</p>
      <p v-if="project.independentKind" class="eyebrow">{{ project.independentKind }}</p>
      <h1>{{ project.title }}</h1>
      <p class="case-summary">{{ project.summary }}</p>
      <div class="case-facts">
        <div>
          <span>My role</span>
          <p>{{ project.role }}</p>
        </div>
        <div>
          <span>Status</span>
          <p>{{ project.status }}</p>
        </div>
        <div>
          <span>Contribution scope</span>
          <p>
            {{
              project.evidence === 'cv_reported'
                ? 'Professional contribution · Anonymized'
                : 'Independent portfolio project'
            }}
          </p>
        </div>
      </div>
    </section>
    <div class="shell case-domain-visual"><ProjectVisual :variant="project.visual" /></div>
    <div class="shell case-body">
      <nav class="case-nav" aria-label="Case study sections">
        <span>In this case study</span>
        <RouterLink
          v-for="section in caseStudySections"
          :key="section.id"
          :to="{ path: route.path, hash: `#${section.id}` }"
          :class="{ 'case-nav-current': activeSection === section.id }"
          :aria-current="activeSection === section.id ? 'location' : undefined"
          @click="activateSection(section.id)"
          >{{ section.label }}</RouterLink
        >
      </nav>
      <div class="case-article">
        <section id="context">
          <p class="eyebrow">01 / Problem</p>
          <h2>The workflow to support.</h2>
          <p>{{ project.context }}</p>
        </section>
        <section id="contributions">
          <p class="eyebrow">02 / My contribution</p>
          <h2>Where I contributed.</h2>
          <ul class="contribution-list">
            <li v-for="item in project.contributions" :key="item">
              <AppIcon name="check" :size="17" /><span>{{ item }}</span>
            </li>
          </ul>
        </section>
        <section id="overview">
          <p class="eyebrow">03 / Simplified flow</p>
          <h2>How the workflow connects.</h2>
          <CaseStudyFlow v-if="project.flow" :flow="project.flow" />
          <ol v-else class="overview-list">
            <li v-for="(item, index) in project.overview" :key="item">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>{{ item }}
            </li>
          </ol>
        </section>
        <section id="decisions">
          <p class="eyebrow">04 / Decisions</p>
          <h2>Engineering choices &amp; contribution.</h2>
          <p class="scope-caption">
            Contribution describes my work. Technical rationale explains the approach; it does not
            imply sole ownership of team architecture decisions.
          </p>
          <article
            v-for="note in project.technicalNotes"
            :key="note.title"
            class="technical-note"
            data-depth
          >
            <h3>{{ note.title }}</h3>
            <p>{{ note.confirmed }}</p>
            <p v-if="note.rationale" class="decision-rationale">
              <strong>Technical rationale:</strong> {{ note.rationale }}
            </p>
            <details class="scope-boundary">
              <summary>Scope limitation</summary>
              <p>{{ note.limitation }}</p>
            </details>
          </article>
        </section>
        <section id="outcome">
          <p class="eyebrow">05 / Outcome</p>
          <h2>What the contribution supports.</h2>
          <p>{{ project.outcome }}</p>
        </section>
        <section id="stack">
          <p class="eyebrow">06 / Tech stack</p>
          <h2>The tools involved.</h2>
          <div class="tag-list case-tags">
            <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
          </div>
          <div
            v-if="
              project.type === 'independent' &&
              (project.repository || project.liveDemo || project.resource)
            "
            class="hero-actions"
          >
            <a
              v-if="project.repository"
              :href="project.repository"
              target="_blank"
              rel="noopener noreferrer"
              class="button button-light"
              >GitHub Repository <AppIcon name="github"
            /></a>
            <a
              v-if="project.resource"
              :href="project.resource.url"
              target="_blank"
              rel="noopener noreferrer"
              class="button button-light"
              >{{ project.resource.label }} <AppIcon name="external"
            /></a>
            <a
              v-if="project.liveDemo"
              :href="project.liveDemo"
              target="_blank"
              rel="noopener noreferrer"
              class="button button-light"
              >Live Demo <AppIcon name="arrow"
            /></a>
          </div>
          <p v-if="project.resource" class="scope-caption">{{ project.resource.note }}</p>
          <DemoCredentials v-if="project.demoAccess" :access="project.demoAccess" />
        </section>
        <div class="disclosure-note">
          <AppIcon name="layers" :size="18" />
          <p>{{ project.disclosure }}</p>
        </div>
      </div>
    </div>
    <div v-if="nextProject" class="shell next-project">
      <span>Next case study</span
      ><RouterLink :to="`/work/${nextProject.slug}`"
        >{{ nextProject.title }}<AppIcon name="right" :size="26"
      /></RouterLink>
    </div>
  </template>
</template>
