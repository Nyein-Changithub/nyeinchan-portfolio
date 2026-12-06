<script setup lang="ts">
import type { Project } from '../types/portfolio'
import AppIcon from './AppIcon.vue'
import FeedbackNotice from './FeedbackNotice.vue'
import { useTransientFeedback } from '../composables/transientFeedback'
defineProps<{ access: NonNullable<Project['demoAccess']> }>()
const { feedback, showFeedback, dismissFeedback } = useTransientFeedback()

async function copyAccess(access: NonNullable<Project['demoAccess']>) {
  try {
    await navigator.clipboard.writeText(
      `${access.email ? `Email: ${access.email}\n` : ''}Password: ${access.password}`,
    )
    showFeedback('Demo credentials copied.')
  } catch {
    showFeedback('Select and copy the public demo credentials shown above.')
  }
}
</script>

<template>
  <details class="demo-access">
    <summary>Demo credentials <AppIcon name="chevron" :size="16" /></summary>
    <dl>
      <div v-if="access.email">
        <dt>Email</dt>
        <dd>
          <code>{{ access.email }}</code>
        </dd>
      </div>
      <div>
        <dt>Password</dt>
        <dd>
          <code>{{ access.password }}</code>
        </dd>
      </div>
    </dl>
    <p>{{ access.note }}</p>
    <button type="button" class="button button-light" @click="copyAccess(access)">
      Copy demo credentials <AppIcon name="copy" :size="16" />
    </button>
    <FeedbackNotice :message="feedback" class="contact-feedback" @dismiss="dismissFeedback" />
  </details>
</template>
