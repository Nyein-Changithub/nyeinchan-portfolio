<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import SystemSketch from '../components/SystemSketch.vue'
import NotFoundView from './NotFoundView.vue'
import { projects } from '../data/portfolio'
const route = useRoute()
const project = computed(() => projects.find((item) => item.slug === route.params.slug))
const nextProject = computed(() => {
  const index = projects.findIndex((item) => item.slug === route.params.slug)
  return projects[(index + 1) % projects.length]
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
      <p class="eyebrow">
        {{ project.domain.toUpperCase() }} <span>/</span>
        {{ project.type === 'demo' ? 'PLANNED PERSONAL DEMO' : 'PROFESSIONAL CASE STUDY' }}
      </p>
      <h1>{{ project.title }}</h1>
      <p class="case-summary">{{ project.summary }}</p>
      <div class="case-facts">
        <div>
          <span>MY ROLE</span>
          <p>{{ project.role }}</p>
        </div>
        <div>
          <span>STATUS</span>
          <p>{{ project.status }}</p>
        </div>
        <div>
          <span>CONTENT BASIS</span>
          <p>
            {{
              project.evidence === 'cv_reported'
                ? 'CV-based contribution summary'
                : 'Proposed · not built or published'
            }}
          </p>
        </div>
      </div>
    </section>
    <div class="shell case-visual"><SystemSketch compact :variant="project.visual" /></div>
    <div class="shell case-body">
      <aside class="case-nav">
        <span>IN THIS {{ project.type === 'demo' ? 'PLAN' : 'CASE STUDY' }}</span
        ><a href="#context">01 · Context</a
        ><a href="#contributions"
          >02 · {{ project.type === 'demo' ? 'Planned scope' : 'My contribution' }}</a
        ><a href="#overview">03 · System overview</a><a href="#decisions">04 · Technical scope</a
        ><a href="#outcome"
          >05 · {{ project.type === 'demo' ? 'Planned verification' : 'Status & limitations' }}</a
        ><a href="#stack">06 · Tech stack</a>
      </aside>
      <div class="case-article">
        <div v-if="project.type === 'demo'" class="planned-callout">
          <AppIcon name="terminal" :size="21" />
          <p>
            <strong>A plan, not a shipped system.</strong> This demo is not implemented. The scope
            and technical approaches below describe proposed future work.
          </p>
        </div>
        <section id="context">
          <p class="eyebrow">01 / CONTEXT</p>
          <h2>
            {{
              project.type === 'demo' ? 'The question to explore.' : 'The workflow behind the work.'
            }}
          </h2>
          <p>{{ project.context }}</p>
        </section>
        <section id="contributions">
          <p class="eyebrow">
            02 / {{ project.type === 'demo' ? 'PLANNED SCOPE' : 'MY CONTRIBUTION' }}
          </p>
          <h2>
            {{
              project.type === 'demo' ? 'A small, reproducible experiment.' : 'Where I contributed.'
            }}
          </h2>
          <ul class="contribution-list">
            <li v-for="contribution in project.contributions" :key="contribution">
              <AppIcon :name="project.type === 'demo' ? 'circle' : 'check'" :size="17" /><span>{{
                contribution
              }}</span>
            </li>
          </ul>
        </section>
        <section id="overview">
          <p class="eyebrow">03 / SYSTEM OVERVIEW</p>
          <h2>The pieces, at a glance.</h2>
          <p class="scope-caption">
            Conceptual overview based on
            {{ project.type === 'demo' ? 'the proposed demo scope' : 'the CV-described scope' }}.
            This is not a verified internal architecture diagram.
          </p>
          <ol class="overview-list">
            <li v-for="(item, index) in project.overview" :key="item">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>{{ item }}
            </li>
          </ol>
        </section>
        <section id="decisions">
          <p class="eyebrow">04 / TECHNICAL SCOPE</p>
          <h2>
            {{
              project.type === 'demo'
                ? 'Approaches to investigate.'
                : 'Technical contribution & boundaries.'
            }}
          </h2>
          <p v-if="project.type !== 'demo'">
            Implementation details stay general where the CV does not describe them.
          </p>
          <article v-for="note in project.technicalNotes" :key="note.title" class="technical-note">
            <h3>{{ note.title }}</h3>
            <p>{{ note.confirmed }}</p>
            <div>
              <span>{{
                project.type === 'demo' ? 'PLANNING NOTE' : 'NOT DETAILED IN THE CV'
              }}</span>
              <p>{{ note.limitation }}</p>
            </div>
          </article>
        </section>
        <section id="outcome">
          <p class="eyebrow">
            05 / {{ project.type === 'demo' ? 'PLANNED VERIFICATION' : 'STATUS & LIMITATIONS' }}
          </p>
          <h2>
            {{
              project.type === 'demo'
                ? 'What the demo should prove.'
                : 'A grounded account of the work.'
            }}
          </h2>
          <p>{{ project.outcome }}</p>
        </section>
        <section id="stack">
          <p class="eyebrow">06 / TECH STACK</p>
          <h2>The tools involved.</h2>
          <div class="tag-list case-tags">
            <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
          </div>
          <div v-if="project.repository || project.liveDemo" class="hero-actions">
            <a
              v-if="project.repository"
              :href="project.repository"
              target="_blank"
              rel="noopener noreferrer"
              class="button button-light"
              >Repository <AppIcon name="github" /></a
            ><a
              v-if="project.liveDemo"
              :href="project.liveDemo"
              target="_blank"
              rel="noopener noreferrer"
              class="button button-light"
              >Live demo <AppIcon name="arrow"
            /></a>
          </div>
          <p v-if="!project.repository" class="repository-note">
            {{
              project.type === 'demo'
                ? 'No public repository yet. This demo is planned and has not been built.'
                : 'No public source repository is linked for this professional contribution.'
            }}
          </p>
          <div v-if="project.publicReferences.length" class="public-references">
            <h3>Public product references</h3>
            <p>
              For product context; these links do not establish sole authorship or disclose source
              code.
            </p>
            <a
              v-for="reference in project.publicReferences"
              :key="reference.url"
              :href="reference.url"
              target="_blank"
              rel="noopener noreferrer"
              >{{ reference.label }}<AppIcon name="arrow" :size="16"
            /></a>
          </div>
        </section>
        <div class="disclosure-note">
          <AppIcon name="layers" :size="18" />
          <p>{{ project.disclosure }}</p>
        </div>
      </div>
    </div>
    <div class="shell next-project">
      <span>NEXT {{ nextProject.type === 'demo' ? 'EXPLORATION' : 'CASE STUDY' }}</span
      ><RouterLink :to="`/work/${nextProject.slug}`"
        >{{ nextProject.shortTitle }}<AppIcon name="right" :size="30"
      /></RouterLink>
    </div>
  </template>
</template>
