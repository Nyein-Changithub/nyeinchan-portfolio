<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { profile } from '../data/portfolio'
const name = ref('')
const email = ref('')
const message = ref('')
const feedback = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
const mailUrl = computed(
  () =>
    `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry${name.value.trim() ? ` from ${name.value.trim()}` : ''}`)}&body=${encodeURIComponent(`Name: ${name.value.trim()}\nReply email: ${email.value.trim()}\n\n${message.value.trim()}`)}`,
)
function compose() {
  if (!name.value.trim() || !message.value.trim()) {
    feedback.value = 'Please add your name and a message before composing your email.'
    return
  }
  clearTimeout(timer)
  window.location.href = mailUrl.value
  feedback.value =
    'Your email app was requested. Review and send your message there. If it did not open, use the email address on the left.'
}
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    feedback.value = 'Email address copied.'
  } catch {
    feedback.value = `Copy this address: ${profile.email}`
  }
  clearTimeout(timer)
  timer = setTimeout(() => {
    feedback.value = ''
  }, 8000)
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <section id="contact" class="contact-section">
    <div class="shell contact-grid">
      <div class="contact-copy">
        <p class="eyebrow"><span>05</span> GET IN TOUCH</p>
        <h2>Good work starts<br />with a conversation<span>.</span></h2>
        <p>
          Have a backend or mobile engineering role in mind? I'd be happy to hear about your team
          and what you're building.
        </p>
        <a class="contact-email" :href="`mailto:${profile.email}`"
          >{{ profile.email }}<AppIcon name="arrow" :size="21"
        /></a>
        <div class="contact-actions">
          <button @click="copyEmail"><AppIcon name="copy" :size="15" />Copy email</button
          ><a :href="profile.github" target="_blank" rel="noopener noreferrer"
            ><AppIcon name="github" :size="16" />GitHub <AppIcon name="arrow" :size="14"
          /></a>
        </div>
        <span class="contact-location"
          ><AppIcon name="location" :size="15" />{{ profile.location }}
          <span>· UTC +06:30</span></span
        >
      </div>
      <form class="contact-form" @submit.prevent="compose">
        <div class="form-topline">
          <span>START A CONVERSATION</span><AppIcon name="mail" :size="19" />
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
          >What are you working on?<textarea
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
        <p class="form-note">
          Opens your email app. Nothing is submitted or stored on this website.
        </p>
        <p class="contact-feedback" role="status" aria-live="polite">{{ feedback }}</p>
      </form>
    </div>
  </section>
</template>
