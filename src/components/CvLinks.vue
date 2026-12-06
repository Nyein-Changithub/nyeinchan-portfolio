<script setup lang="ts">
import { profile } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
import FeedbackNotice from './FeedbackNotice.vue'
import { useTransientFeedback } from '../composables/transientFeedback'
defineProps<{ requestViaEmail?: boolean; prominent?: boolean; requestOnly?: boolean }>()
const { feedback, showFeedback, dismissFeedback } = useTransientFeedback()
</script>

<template>
  <div class="cv-links" :class="{ 'cv-links-prominent': prominent }">
    <a
      v-if="requestOnly"
      :href="`mailto:${profile.email}?subject=CV%20request`"
      :class="prominent ? 'button button-light' : 'text-link'"
      @click="
        showFeedback(
          'Email app requested for a CV enquiry. If no app opens, copy the email address in the contact section.',
        )
      "
    >
      Request CV <AppIcon name="mail" :size="16" />
    </a>
    <template v-else-if="profile.cvUrl">
      <a
        v-if="!prominent"
        :href="profile.cvUrl"
        class="text-link"
        target="_blank"
        rel="noopener noreferrer"
        @click="showFeedback('CV requested in a new tab. If it did not open, use Download CV.')"
      >
        View CV (PDF) <AppIcon name="arrow" :size="16" />
      </a>
      <a
        :href="profile.cvUrl"
        :class="prominent ? 'button button-light' : 'text-link'"
        download
        @click="showFeedback('CV download requested. Check your browser downloads.')"
      >
        Download CV <AppIcon name="download" :size="16" />
      </a>
    </template>
    <a
      v-else-if="requestViaEmail"
      :href="`mailto:${profile.email}?subject=CV%20request`"
      class="text-link"
      @click="
        showFeedback(
          'Email app requested for a CV enquiry. If no app opens, use Copy email or Open Gmail below.',
        )
      "
    >
      Request CV by email <AppIcon name="arrow" :size="16" />
    </a>
    <RouterLink v-else to="/#contact" :class="prominent ? 'button button-light' : 'text-link'">
      Request CV <AppIcon name="arrow" :size="16" />
    </RouterLink>
    <FeedbackNotice class="cv-feedback" :message="feedback" @dismiss="dismissFeedback" />
  </div>
</template>
