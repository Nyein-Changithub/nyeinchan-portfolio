<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ContactSection from '../components/ContactSection.vue'
import CvLinks from '../components/CvLinks.vue'
import {
  engineeringEvidence,
  experience,
  profile,
  proofPoints,
  publicProjects,
  techStack,
} from '../data/portfolio'
const featuredProjects = publicProjects
  .filter((project) => project.type === 'professional' && project.featured)
  .slice(0, 3)
</script>

<template>
  <section class="hero shell recruitment-hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="hero-name">{{ profile.name }}</p>
      <h1 id="hero-title">{{ profile.role }}</h1>
      <p class="hero-focus">{{ profile.focus }}</p>
      <p class="hero-description">
        I build maintainable business applications and REST APIs, with production experience across
        booking, e-commerce, healthcare, integrations, and mobile workflows.
      </p>
      <p class="hero-evidence">
        PHP, Laravel &amp; MySQL in professional work. Vue.js demonstrated through this portfolio.
      </p>
      <div class="hero-actions" aria-label="Portfolio actions">
        <RouterLink to="/work" class="button button-dark"
          >View Work <AppIcon name="right"
        /></RouterLink>
        <CvLinks prominent request-only />
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="button button-quiet"
        >
          <AppIcon name="github" :size="17" />GitHub
        </a>
        <RouterLink to="/#contact" class="button button-quiet"
          >Contact Me <AppIcon name="mail" :size="17"
        /></RouterLink>
      </div>
      <p class="hero-availability">
        <AppIcon name="location" :size="16" />{{ profile.location }} <span>·</span>
        <strong>{{ profile.availability }}</strong>
      </p>
      <p class="hero-evidence">Production experience since 2025</p>
    </div>
  </section>

  <section class="proof-bar shell" aria-label="Skills and evidence at a glance">
    <ul>
      <li v-for="proof in proofPoints" :key="proof.title">
        <strong>{{ proof.title }}</strong><span>{{ proof.basis }}</span>
      </li>
    </ul>
  </section>

  <section id="work" class="work-section">
    <div class="shell section-space">
      <div class="section-intro">
        <SectionHeading
          number="01"
          eyebrow="Selected work"
          title="Professional contributions"
          description="Selected contributions to existing business systems. Detailed scope and limitations are inside each case study."
        />
        <RouterLink to="/work" class="text-link all-work"
          >View all work <AppIcon name="arrow"
        /></RouterLink>
      </div>
      <div class="project-grid recruitment-projects">
        <ProjectCard
          v-for="(project, index) in featuredProjects"
          :key="project.slug"
          :project="project"
          :index="index"
        />
      </div>
    </div>
  </section>

  <section id="engineering" class="shell section-space">
    <SectionHeading
      number="02"
      eyebrow="Engineering evidence"
      title="Practical backend experience"
      description="Professional contributions, CV-reported skills, and independent frontend work are identified separately."
    />
    <div class="evidence-grid">
      <article v-for="item in engineeringEvidence" :key="item.title">
        <p class="evidence-basis">{{ item.basis }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.detail }}</p>
      </article>
    </div>
    <RouterLink to="/work/developer-portfolio" class="text-link evidence-link"
      >Explore the Vue.js portfolio implementation <AppIcon name="right"
    /></RouterLink>
  </section>

  <section id="expertise" class="skills-section">
    <div class="shell section-space">
      <SectionHeading
        number="03"
        eyebrow="Skills"
        title="A focused, connected toolkit"
        description="Backend and data experience, Vue.js frontend evidence, and Flutter as a secondary strength."
      />
      <div class="strength-grid tech-stack-grid">
        <article v-for="group in techStack" :key="group.title" class="strength-item">
          <div class="strength-top">
            <AppIcon :name="group.icon as 'backend' | 'mobile' | 'cloud'" :size="24" /><span>{{
              group.number
            }}</span>
          </div>
          <h3>{{ group.title }}</h3>
          <p>{{ group.description }}</p>
          <ul>
            <li v-for="skill in group.skills" :key="skill"><span></span>{{ skill }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <section id="experience" class="shell section-space experience-grid">
    <div>
      <SectionHeading number="04" eyebrow="Experience" title="Business workflows, in practice." />
      <p class="approach-copy">
        Production experience since 2025, supported by an earlier background in finance and business
        operations.
      </p>
    </div>
    <div class="timeline">
      <article v-for="item in experience" :key="item.title">
        <span class="timeline-dot" :class="{ current: item.current }"></span>
        <div class="timeline-meta">
          <span>{{ item.period }}</span><span v-if="item.current" class="current-badge"
            >Current in CV</span
          >
        </div>
        <h3>{{ item.title }}</h3>
        <p class="timeline-org">{{ item.organization }}</p>
        <p>{{ item.detail }}</p>
      </article>
    </div>
  </section>
  <ContactSection />
</template>
