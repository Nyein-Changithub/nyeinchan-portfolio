<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SystemSketch from '../components/SystemSketch.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectFilters from '../components/ProjectFilters.vue'
import ContactSection from '../components/ContactSection.vue'
import { experience, profile, projects, standards, strengths } from '../data/portfolio'
import { filterProjects, type CategoryFilter } from '../composables/projectFilters'
const category = ref<CategoryFilter>('all')
const selected = computed(() =>
  filterProjects(
    projects.filter((p) => p.featured),
    category.value,
    'all',
  ),
)
</script>
<template>
  <section class="hero shell">
    <div class="hero-copy">
      <p class="eyebrow hero-eyebrow">
        <span class="small-line"></span> BACKEND THINKING. MOBILE DELIVERY.
      </p>
      <p class="hero-name">Hi, I'm Nyein Chan Aung.</p>
      <h1>Behind the API.<br />Into the <span>app.</span></h1>
      <h2>{{ profile.role }}</h2>
      <p class="hero-description">
        I build Laravel APIs and Flutter applications, connecting business workflows with practical,
        maintainable software.
      </p>
      <div class="hero-actions">
        <RouterLink to="/work" class="button button-dark"
          >Explore my work <AppIcon name="arrow" /></RouterLink
        ><a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="button button-light"
          ><AppIcon name="github" :size="17" />GitHub</a
        ><a v-if="profile.cvUrl" :href="profile.cvUrl" class="hero-cv" download
          >Download CV <AppIcon name="download" :size="15" /></a
        ><a v-else :href="`mailto:${profile.email}?subject=CV%20request`" class="hero-cv"
          >Request CV <AppIcon name="arrow" :size="15"
        /></a>
      </div>
      <div class="hero-location">
        <AppIcon name="location" :size="14" />Based in Yangon, Myanmar <span>·</span
        ><RouterLink to="/#contact">Let's connect <AppIcon name="arrow" :size="13" /></RouterLink>
      </div>
    </div>
    <div class="hero-illustration">
      <SystemSketch />
      <div class="sketch-note">
        <span class="hand-line"></span>Where backend logic meets mobile experience.
      </div>
    </div>
  </section>
  <div class="stack-strip shell">
    <span class="stack-label">MY EVERYDAY TOOLKIT</span>
    <div>
      <span><b class="stack-symbol">L</b>Laravel</span
      ><span><b class="stack-symbol flutter-symbol">F</b>Flutter</span
      ><span><AppIcon name="data" :size="17" />MySQL</span
      ><span><AppIcon name="layers" :size="17" />Redis</span
      ><span><AppIcon name="backend" :size="17" />REST APIs</span>
    </div>
    <span class="stack-end">Built around real workflows.</span>
  </div>
  <section id="expertise" class="shell section-space">
    <div class="section-intro">
      <SectionHeading
        number="01"
        eyebrow="ENGINEERING STRENGTHS"
        title="Connected skills. Practical experience."
      />
      <p>
        From database design to the app in someone's hand. Experience with new systems and the
        codebases already in production.
      </p>
    </div>
    <div class="strength-grid">
      <article v-for="strength in strengths" :key="strength.title" class="strength-item">
        <div class="strength-top">
          <AppIcon
            :name="strength.icon as 'backend' | 'data' | 'mobile' | 'cloud'"
            :size="25"
          /><span>{{ strength.number }}</span>
        </div>
        <h3>{{ strength.title }}</h3>
        <p>{{ strength.description }}</p>
        <ul>
          <li v-for="skill in strength.skills" :key="skill"><span></span>{{ skill }}</li>
        </ul>
      </article>
    </div>
    <p class="maintenance-note">
      <AppIcon name="branch" :size="16" />Also comfortable extending existing Blade, jQuery, and
      Bootstrap codebases.
    </p>
  </section>
  <section id="work" class="work-section">
    <div class="shell section-space">
      <div class="section-intro">
        <SectionHeading
          number="02"
          eyebrow="SELECTED WORK"
          title="Real workflows. Considered contributions."
          description="A closer look at the systems I've contributed to, and the work I owned."
        /><RouterLink to="/work" class="text-link all-work"
          >View all work <AppIcon name="arrow"
        /></RouterLink>
      </div>
      <ProjectFilters :category="category" type="all" @category="category = $event" />
      <p class="sr-only" aria-live="polite">{{ selected.length }} selected projects</p>
      <div class="project-grid">
        <ProjectCard
          v-for="(project, index) in selected"
          :key="project.slug"
          :project="project"
          :index="index"
          :featured="index === 0"
        />
      </div>
      <p class="work-disclaimer">
        <AppIcon name="layers" :size="15" />CV-based summaries. Conceptual illustrations. No
        confidential implementation details.
      </p>
    </div>
  </section>
  <section id="approach" class="shell section-space approach-grid">
    <div>
      <SectionHeading
        number="03"
        eyebrow="ENGINEERING APPROACH"
        title="The details behind dependable work."
      />
      <p class="approach-copy">
        Clear inputs, consistent data, and changes the next developer can understand. These are the
        principles I aim to bring to my work.
      </p>
      <div class="code-note">
        <span class="code-dots"><i></i><i></i><i></i></span>
        <p>
          <span>// a working principle</span><br />make_it_clear<span>();</span
          ><br />keep_it_maintainable<span>();</span>
        </p>
        <small>Thoughtfulness over unnecessary complexity.</small>
      </div>
    </div>
    <div class="standards-list">
      <article v-for="standard in standards" :key="standard.number">
        <span>{{ standard.number }}</span>
        <div>
          <h3>{{ standard.title }}</h3>
          <p>{{ standard.description }}</p>
        </div>
        <AppIcon name="check" :size="17" />
      </article>
    </div>
  </section>
  <section id="experience" class="experience-section">
    <div class="shell section-space experience-grid">
      <div>
        <SectionHeading number="04" eyebrow="THE JOURNEY SO FAR" title="Experience with context." />
        <p class="approach-copy">
          Software development informed by business processes, production maintenance, and hands-on
          delivery.
        </p>
        <a v-if="profile.cvUrl" :href="profile.cvUrl" class="text-link" download
          >Download my CV <AppIcon name="download" :size="16" /></a
        ><a v-else :href="`mailto:${profile.email}?subject=CV%20request`" class="text-link"
          >Request my CV <AppIcon name="arrow" :size="16"
        /></a>
      </div>
      <div class="timeline">
        <article v-for="item in experience" :key="item.title">
          <span class="timeline-dot" :class="{ current: item.current }"></span>
          <div class="timeline-meta">
            <span>{{ item.period }}</span
            ><span v-if="item.current" class="current-badge">CURRENT IN CV</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p class="timeline-org">{{ item.organization }}</p>
          <p>{{ item.detail }}</p>
        </article>
      </div>
    </div>
  </section>
  <ContactSection />
</template>
