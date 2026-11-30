<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
</script>
<template>
  <section class="shell not-found">
    <p class="eyebrow">404 / PAGE NOT FOUND</p>
    <h1>A route less travelled.</h1>
    <p>This page doesn't exist. You can explore the selected work or head back home.</p>
    <div class="hero-actions">
      <RouterLink to="/" class="button button-dark"
        >Back to home <AppIcon name="right" /></RouterLink
      ><RouterLink to="/work" class="button button-light">Explore work</RouterLink>
    </div>
  </section>
</template>
