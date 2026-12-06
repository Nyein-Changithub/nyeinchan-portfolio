<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import CvLinks from './CvLinks.vue'
import { profile } from '../data/portfolio'
const name = ref('')
const email = ref('')
const message = ref('')
const feedback = ref('')
const emailFeedback = ref('')
const manualDraft = ref('')
const form = ref<HTMLFormElement | null>(null)
const emailCopied = ref(false)
const draftCopied = ref(false)
const copyingEmail = ref(false)
const copyingDraft = ref(false)
watch([name, email, message], () => {
  draftCopied.value = false
  manualDraft.value = ''
  feedback.value = ''
})
const subject = computed(
  () => `Portfolio enquiry${name.value.trim() ? ` from ${name.value.trim()}` : ''}`,
)
const body = computed(
  () => `Name: ${name.value.trim()}\nReply email: ${email.value.trim()}\n\n${message.value.trim()}`,
)
const mailUrl = computed(
  () =>
    `mailto:${profile.email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body.value)}`,
)
const gmailUrl = computed(
  () =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body.value)}`,
)
function validDraft() {
  if (!form.value?.reportValidity()) return false
  if (!name.value.trim() || !message.value.trim()) {
    feedback.value = 'Please add your name and a message; spaces alone are not enough.'
    return false
  }
  return true
}
function compose() {
  if (!validDraft()) return
  window.location.href = mailUrl.value
  feedback.value =
    'Email app requested. Your message has not been sent. If no app opens, copy the draft or open Gmail below.'
}
async function copyEmail() {
  copyingEmail.value = true
  emailCopied.value = false
  try {
    await navigator.clipboard.writeText(profile.email)
    emailCopied.value = true
    emailFeedback.value = 'Email address copied. Paste it into your preferred email service.'
  } catch {
    emailFeedback.value = `Clipboard unavailable. Select and copy the address above: ${profile.email}`
  } finally {
    copyingEmail.value = false
  }
}
async function copyDraft() {
  if (!validDraft()) return
  copyingDraft.value = true
  draftCopied.value = false
  const draft = `To: ${profile.email}\nSubject: ${subject.value}\n\n${body.value}`
  try {
    await navigator.clipboard.writeText(draft)
    manualDraft.value = ''
    draftCopied.value = true
    feedback.value = 'Draft copied. Paste it into any email service, review it, then send.'
  } catch {
    manualDraft.value = draft
    feedback.value = 'Clipboard unavailable. Select and copy your draft below.'
  } finally {
    copyingDraft.value = false
  }
}
</script>
<template>
  <section id="contact" class="contact-section">
    <div class="shell contact-grid">
      <div class="contact-copy">
        <p class="eyebrow">Next conversation</p>
        <h2>Have a backend or mobile role in mind?</h2>
        <p>
          I'm open to backend, mobile, and application development roles. Get in touch about your
          team or project.
        </p>
        <a class="contact-email" :href="`mailto:${profile.email}`"
          >{{ profile.email }}<AppIcon name="arrow" :size="21"
        /></a>
        <div class="contact-actions">
          <button
            type="button"
            :disabled="copyingEmail"
            :aria-busy="copyingEmail"
            @click="copyEmail"
          >
            <AppIcon :name="emailCopied ? 'check' : 'copy'" :size="15" />{{
              copyingEmail ? 'Copying…' : emailCopied ? 'Email copied' : 'Copy email'
            }}</button
          ><a :href="profile.github" target="_blank" rel="noopener noreferrer"
            ><AppIcon name="github" :size="16" />GitHub <AppIcon name="arrow" :size="14"
          /></a>
        </div>
        <p class="contact-feedback" role="status" aria-live="polite">{{ emailFeedback }}</p>
        <a
          :href="`mailto:${profile.email}?subject=CV%20request`"
          class="button button-light contact-cv"
          >Request CV <AppIcon name="mail" :size="16"
        /></a>
        <CvLinks request-via-email />
        <p class="contact-help">
          No email app? Copy the address and use any email service.
          {{ profile.cvUrl ? 'My CV is also available above.' : 'You can request my CV here.' }}
        </p>
        <span class="contact-location"
          ><AppIcon name="location" :size="15" />{{ profile.location }}
          <span>· UTC +06:30</span></span
        >
      </div>
      <form ref="form" class="contact-form" @submit.prevent="compose">
        <div class="form-topline">
          <span>Start a conversation</span><AppIcon name="mail" :size="19" />
        </div>
        <div class="form-row">
          <label
            >Your name<input
              v-model="name"
              name="name"
              autocomplete="name"
              placeholder="Alex Morgan"
              required
              maxlength="100" /></label
          ><label
            >Email address<input
              v-model="email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="alex@company.com"
              required
              maxlength="254"
          /></label>
        </div>
        <label
          >Role or project details<textarea
            v-model="message"
            name="message"
            placeholder="A little about the role, team, or project…"
            rows="4"
            required
            maxlength="3000"
          ></textarea></label
        ><button type="submit" class="button button-dark">
          Compose email <AppIcon name="arrow" :size="17" />
        </button>
        <div class="draft-actions">
          <button
            type="button"
            class="button button-light"
            :disabled="copyingDraft"
            :aria-busy="copyingDraft"
            @click="copyDraft"
          >
            {{ copyingDraft ? 'Copying…' : draftCopied ? 'Draft copied' : 'Copy email draft' }}
            <AppIcon :name="draftCopied ? 'check' : 'copy'" :size="16" />
          </button>
          <a
            :href="gmailUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-link"
            @click="
              feedback =
                'Gmail draft requested in a new tab. Sign in if needed, then review and send. Your message has not been sent.'
            "
            >Open Gmail <AppIcon name="arrow" :size="16"
          /></a>
        </div>
        <p class="form-note">
          Compose email opens your email app; Gmail opens a browser draft and may require sign-in.
          Review and send there. Nothing is submitted or stored on this website.
        </p>
        <p class="contact-feedback" role="status" aria-live="polite">{{ feedback }}</p>
        <label v-if="manualDraft" class="manual-draft"
          >Your draft — select and copy
          <textarea
            :value="manualDraft"
            readonly
            rows="8"
            @focus="($event.target as HTMLTextAreaElement).select()"
          ></textarea>
        </label>
      </form>
    </div>
  </section>
</template>
