<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ContactSection from '../components/ContactSection.vue'
import CvLinks from '../components/CvLinks.vue'
import ContributionPreview from '../components/ContributionPreview.vue'
import {
  deliveryScope,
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
      <p class="hero-kicker">
        <span aria-hidden="true"></span>Software for real business workflows
      </p>
      <h1 id="hero-title">{{ profile.name }}</h1>
      <h2 class="hero-role">{{ profile.role }}</h2>
      <p class="hero-focus">{{ profile.focus }}</p>
      <p class="hero-description">
        I build Laravel backends and Flutter apps, from database design and REST APIs to
        integrations, server setup, deployment, and mobile releases.
      </p>
      <div class="hero-actions" aria-label="Portfolio actions">
        <RouterLink to="/work" class="button button-dark"
          >View Work <AppIcon name="arrow"
        /></RouterLink>
        <CvLinks prominent />
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="button button-quiet"
          ><AppIcon name="github" :size="17" />GitHub</a
        >
        <RouterLink to="/#contact" class="button button-quiet"
          >Contact Me <AppIcon name="mail" :size="17"
        /></RouterLink>
      </div>
      <div class="hero-meta">
        <span><AppIcon name="location" :size="15" />{{ profile.location }}</span>
        <span>Production experience since 2025</span>
      </div>
      <p class="hero-availability">
        <span class="availability-dot" aria-hidden="true"></span>{{ profile.availability }}
      </p>
    </div>
    <ContributionPreview :projects="featuredProjects" />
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
          title="The work behind the skills."
          description="Anonymized contributions across healthcare, transport, and hotel booking."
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
          :featured="index === 0"
        />
      </div>
    </div>
  </section>

  <section id="engineering" class="shell section-space">
    <SectionHeading
      number="02"
      eyebrow="Engineering evidence"
      title="From database to deployment."
      description="Backend, infrastructure, integrations, and mobile delivery across projects."
    />
    <div class="engineering-layout">
      <div class="engineering-list">
        <details v-for="item in engineeringEvidence" :key="item.title" class="engineering-row">
          <summary>
            <span
              ><strong>{{ item.title }}</strong
              ><small>{{ item.basis }}</small></span
            ><AppIcon name="chevron" :size="18" />
          </summary>
          <p>{{ item.detail }}</p>
        </details>
      </div>
      <aside class="delivery-scope" aria-labelledby="delivery-scope-title">
        <p class="eyebrow">Across the delivery lifecycle</p>
        <h3 id="delivery-scope-title">Data. APIs. Apps. Releases.</h3>
        <p>Experience contributing to new applications and maintaining production codebases.</p>
        <ol>
          <li v-for="step in deliveryScope" :key="step.title">
            <strong>{{ step.title }}</strong><span>{{ step.detail }}</span>
          </li>
        </ol>
        <RouterLink to="/work?type=professional" class="text-link"
          >Explore my contributions <AppIcon name="arrow"
        /></RouterLink>
      </aside>
    </div>
  </section>

  <section id="expertise" class="skills-section">
    <div class="shell section-space">
      <SectionHeading
        number="03"
        eyebrow="Skills"
        title="A focused, connected toolkit"
        description="The tools I use across backend, server, and mobile work."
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
        Production experience since 2025, with an earlier background in finance and business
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
