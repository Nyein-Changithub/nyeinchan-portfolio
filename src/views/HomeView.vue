<script setup lang="ts">
import { ref } from 'vue'
import DeveloperPortrait from '../components/DeveloperPortrait.vue'
import RoleTypewriter from '../components/RoleTypewriter.vue'
import { useRevealMotion } from '../composables/revealMotion'
import AppIcon from '../components/AppIcon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ContactSection from '../components/ContactSection.vue'
import CvLinks from '../components/CvLinks.vue'
import DemoCredentials from '../components/DemoCredentials.vue'
import {
  about,
  education,
  deliveryScope,
  engineeringEvidence,
  experience,
  profile,
  proofPoints,
  publicProjects,
  techStack,
  toolkit,
  workingPrinciples,
} from '../data/portfolio'
const homeRoot = ref<HTMLElement | null>(null)
useRevealMotion(homeRoot)
const featuredProjects = publicProjects
  .filter((project) => project.type === 'professional' && project.featured)
  .slice(0, 3)
const independentProjects = publicProjects.filter((project) => project.type === 'independent')
</script>

<template>
  <div ref="homeRoot" class="home-page">
    <section class="hero shell recruitment-hero" id="home" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-kicker">
          <span aria-hidden="true"></span>Software for real business workflows
        </p>
        <p class="hero-evidence">Production experience since 2025</p>
        <h1 id="hero-title">
          <span class="hero-name-highlight">{{ profile.name }}</span>
        </h1>
        <h2 class="hero-role">{{ profile.role }}</h2>
        <RoleTypewriter class="hero-role-animation" />
        <p class="hero-focus">{{ profile.focus }}</p>
        <p class="hero-description">
          I build and maintain Laravel applications and Flutter apps for business workflows. My
          experience spans database design, integrations, real-time features, server deployment, and
          mobile store releases.
        </p>
        <div class="hero-actions" aria-label="Portfolio actions">
          <RouterLink to="/work" class="button button-dark"
            >View Case Studies <AppIcon name="arrow"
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
            >Contact <AppIcon name="mail" :size="17"
          /></RouterLink>
        </div>
        <div class="hero-meta">
          <span><AppIcon name="location" :size="15" />{{ profile.location }}</span>
        </div>
        <p class="hero-availability">
          <span class="availability-dot" aria-hidden="true"></span>{{ profile.availability }}
        </p>
      </div>
      <div class="hero-visual-frame">
        <DeveloperPortrait featured />
        <div class="hero-toolkit" aria-label="Core toolkit">
          <span>Laravel</span><span>MySQL</span><span>Flutter</span>
        </div>
      </div>
      <div
        class="toolkit-marquee"
        role="region"
        aria-label="Technology and integration toolkit"
        tabindex="0"
      >
        <div class="toolkit-track">
          <ul class="toolkit-items">
            <li v-for="tool in toolkit" :key="tool">{{ tool }}<span aria-hidden="true">✦</span></li>
          </ul>
          <ul class="toolkit-items" aria-hidden="true">
            <li v-for="tool in toolkit" :key="tool">{{ tool }}<span>✦</span></li>
          </ul>
        </div>
      </div>
      <div class="proof-bar hero-proof" aria-label="Skills and evidence at a glance">
        <ul>
          <li v-for="proof in proofPoints" :key="proof.title">
            <strong>{{ proof.title }}</strong><span>{{ proof.basis }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section id="about" class="shell section-space about-section" aria-labelledby="about-title">
      <div class="section-heading about-heading">
        <p class="eyebrow">01 · Who I am</p>
        <h2 id="about-title">About me</h2>
      </div>
      <aside class="about-profile">
        <DeveloperPortrait />
        <h3>{{ profile.name }}</h3>
        <p>{{ profile.role }}</p>
        <RoleTypewriter class="about-role-animation" />
        <dl class="about-facts">
          <div>
            <dt>Location</dt>
            <dd>{{ profile.location }}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a :href="profile.phoneUri">{{ profile.phone }}</a>
            </dd>
          </div>
          <div>
            <dt>Production experience</dt>
            <dd>Since 2025</dd>
          </div>
        </dl>
        <a
          class="button button-light"
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub <AppIcon name="arrow" /></a
        ><a
          class="button button-light"
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          >LinkedIn <AppIcon name="arrow"
        /></a>
      </aside>
      <div class="about-intro">
        <h3>{{ about.introduction }}</h3>
        <p class="about-description">{{ about.description }}</p>
        <p class="about-background">{{ about.background }}</p>
        <div class="about-strengths">
          <article v-for="strength in about.strengths" :key="strength.title">
            <div>
              <h3>{{ strength.title }}</h3>
              <p>{{ strength.detail }}</p>
            </div>
          </article>
        </div>
        <div class="about-links" role="group" aria-label="Experience and CV">
          <RouterLink to="/#experience" class="button button-light"
            >My Experience <AppIcon name="arrow"
          /></RouterLink>
          <a
            v-if="profile.cvUrl"
            :href="profile.cvUrl"
            class="button button-light"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View CV (PDF, opens in a new tab)"
            >View CV (PDF) <AppIcon name="arrow"
          /></a>
          <RouterLink v-else to="/#contact" class="button button-light"
            >Request CV <AppIcon name="mail"
          /></RouterLink>
        </div>
      </div>
    </section>

    <section id="expertise" class="skills-section">
      <div class="shell section-space">
        <SectionHeading
          number="02"
          eyebrow="Skills"
          title="Tech stack"
          description="The tools I use across backend, server, and mobile work."
        />
        <div class="strength-grid tech-stack-grid" data-reveal>
          <article v-for="group in techStack" :key="group.title" class="strength-item" data-depth>
            <div class="strength-top">
              <AppIcon :name="group.icon as 'backend' | 'mobile' | 'cloud'" :size="24" />
            </div>
            <h3>{{ group.title }}</h3>
            <p>{{ group.description }}</p>
            <ul class="skill-chips">
              <li v-for="skill in group.skills" :key="skill">{{ skill }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section id="experience" class="shell section-space experience-grid">
      <div>
        <SectionHeading number="03" eyebrow="Experience" title="Experience" />
        <p class="approach-copy">
          I work across new applications and existing production systems, from data and APIs to
          integrations and mobile releases.
        </p>
        <p class="experience-context">
          An earlier finance and banking background informs my attention to business workflows and
          data accuracy.
        </p>
      </div>
      <div class="timeline" data-reveal>
        <article v-for="item in experience" :key="item.title">
          <span class="timeline-dot" :class="{ current: item.current }"></span>
          <div class="timeline-meta">
            <span>{{ item.period }}</span><span v-if="item.current" class="current-badge"
              >Current</span
            >
          </div>
          <h3>{{ item.title }}</h3>
          <p class="timeline-org">{{ item.organization }}</p>
          <p>{{ item.detail }}</p>
          <ul class="experience-contributions">
            <li v-for="point in item.contributions" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
    </section>
    <section id="work" class="work-section">
      <div class="shell section-space">
        <div class="section-intro">
          <SectionHeading
            number="04"
            eyebrow="Selected work"
            title="Projects"
            description="Anonymized contributions across healthcare, transport, and AI-assisted booking integration."
          />
          <RouterLink to="/work" class="text-link all-work"
            >View all work <AppIcon name="arrow"
          /></RouterLink>
        </div>
        <div class="project-grid recruitment-projects" data-reveal>
          <ProjectCard
            v-for="(project, index) in featuredProjects"
            :key="project.slug"
            :project="project"
            :index="index"
          />
        </div>
        <div class="independent-work" aria-labelledby="independent-work-title">
          <h3 id="independent-work-title">Independent Projects &amp; Engineering Writing</h3>
          <p>
            Public source, applications, and practical documentation, separate from professional
            contributions.
          </p>
          <ul class="independent-work-list">
            <li v-for="project in independentProjects" :key="project.slug">
              <p class="eyebrow">{{ project.independentKind }}</p>
              <h4>{{ project.title }}</h4>
              <div class="compact-project-actions">
                <RouterLink :to="`/work/${project.slug}`" class="text-link"
                  >Case study <AppIcon name="arrow" :size="16"
                /></RouterLink>
                <a
                  v-if="project.repository"
                  :href="project.repository"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-link"
                  >GitHub <AppIcon name="github" :size="15"
                /></a>
                <a
                  v-if="project.resource"
                  :href="project.resource.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-link"
                  >{{ project.resource.label }} <AppIcon name="external" :size="15"
                /></a>
              </div>
              <DemoCredentials v-if="project.demoAccess" :access="project.demoAccess" />
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="engineering" class="shell section-space">
      <SectionHeading
        number="04 / A"
        eyebrow="How I contribute"
        title="Engineering & delivery"
        description="My contribution across the delivery lifecycle: data design, APIs, integrations, deployment, and mobile releases. Expand an area to see the details."
      />
      <div class="principles-strip" aria-label="Working principles">
        <article v-for="principle in workingPrinciples" :key="principle.title">
          <h3>{{ principle.title }}</h3>
          <p>{{ principle.detail }}</p>
        </article>
      </div>
      <div class="engineering-layout" data-reveal>
        <div class="engineering-list">
          <details v-for="item in engineeringEvidence" :key="item.title" class="engineering-row">
            <summary>
              <span
                ><strong>{{ item.title }}</strong
                ><small>{{ item.summary }}</small></span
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

    <section
      id="education"
      class="shell section-space education-section"
      aria-labelledby="education-title"
    >
      <div class="section-heading">
        <p class="eyebrow"><span class="section-number" aria-hidden="true">05</span> Education</p>
        <h2 id="education-title">Education &amp; Training</h2>
      </div>
      <div v-if="education.length" class="education-list">
        <article
          v-for="entry in education"
          :key="`${entry.institution}-${entry.qualification}`"
          class="education-card"
        >
          <h3>{{ entry.qualification }}</h3>
          <p>{{ entry.institution }} · {{ entry.period }}</p>
          <p v-if="entry.skills">{{ entry.skills }}</p>
          <p v-if="entry.status === 'In progress'">{{ entry.status }}</p>
        </article>
      </div>
      <div v-else class="education-enquiry">
        <div>
          <h3>More about my background</h3>
          <p>Please get in touch for education details.</p>
        </div>
        <a :href="`mailto:${profile.email}?subject=Education%20enquiry`" class="text-link"
          >Ask about education <AppIcon name="arrow"
        /></a>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
