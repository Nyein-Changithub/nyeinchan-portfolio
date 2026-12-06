<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../types/portfolio'
const props = defineProps<{ variant: Project['visual']; compact?: boolean }>()
const labels = {
  health: 'Healthcare',
  transport: 'Transport booking',
  hotel: 'Hotel booking',
  commerce: 'E-commerce',
  integration: 'System integration',
  lab: 'Independent web work',
}
const label = computed(() => labels[props.variant])
</script>

<template>
  <figure class="project-visual" :class="[{ 'visual-compact': compact }, `visual-${variant}`]">
    <svg
      class="domain-art"
      viewBox="0 0 480 220"
      role="img"
      :aria-label="`${label} — conceptual domain illustration`"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse class="art-ground" cx="240" cy="185" rx="154" ry="14" />
      <g v-if="variant === 'transport'" class="art-scene">
        <path class="art-route" d="M48 160h35m284 0h65" />
        <rect class="art-side" x="104" y="66" width="280" height="103" rx="18" />
        <rect class="art-main" x="94" y="56" width="280" height="103" rx="18" />
        <path class="art-line" d="M105 123h253" />
        <rect class="art-glass" x="110" y="71" width="43" height="38" rx="6" />
        <rect class="art-glass" x="165" y="71" width="43" height="38" rx="6" />
        <rect class="art-glass" x="220" y="71" width="43" height="38" rx="6" />
        <path class="art-glass" d="M282 71h48q25 0 25 24v14h-73z" />
        <circle class="art-wheel" cx="155" cy="163" r="20" />
        <circle class="art-wheel" cx="319" cy="163" r="20" />
        <circle class="art-hub" cx="155" cy="163" r="8" />
        <circle class="art-hub" cx="319" cy="163" r="8" />
        <rect class="art-white" x="342" y="133" width="16" height="8" rx="3" />
      </g>
      <g v-else-if="variant === 'health'" class="art-scene">
        <path class="art-side" d="M178 59h129v119H178z" />
        <rect class="art-main" x="164" y="45" width="129" height="133" rx="10" />
        <rect class="art-white" x="203" y="60" width="51" height="45" rx="9" />
        <path class="art-cross" d="M229 69v26m-13-13h26" />
        <rect class="art-glass" x="179" y="119" width="24" height="23" rx="3" />
        <rect class="art-glass" x="255" y="119" width="24" height="23" rx="3" />
        <path class="art-white" d="M216 178v-48h25v48" />
        <rect class="art-paper" x="304" y="94" width="65" height="81" rx="9" />
        <path class="art-line" d="M317 114h39m-39 17h27m-27 17h34" />
        <path class="art-pulse" d="M62 130h29l10-22 15 43 13-21h20" />
      </g>
      <g v-else-if="variant === 'hotel'" class="art-scene">
        <rect class="art-side" x="150" y="46" width="180" height="134" rx="10" />
        <rect class="art-main" x="136" y="34" width="180" height="146" rx="10" />
        <path
          class="art-glass"
          d="M155 57h27v23h-27zm43 0h27v23h-27zm43 0h27v23h-27zm-86 40h27v23h-27zm43 0h27v23h-27zm43 0h27v23h-27z"
        />
        <path class="art-white" d="M205 180v-39h37v39" />
        <rect class="art-paper" x="289" y="124" width="78" height="49" rx="9" />
        <path class="art-line" d="M300 150v-13m0 8h55v13m-55-5h55m-44-15h12v7h-12" />
        <path class="art-line" d="M87 180v-59m-15 0h30" />
      </g>
      <g v-else-if="variant === 'commerce'" class="art-scene">
        <path class="art-side" d="m138 67 106-32 116 38-106 35z" />
        <path class="art-main" d="m138 67 116 41v77l-116-39z" />
        <path class="art-side" d="m254 108 106-35v76l-106 36z" />
        <path class="art-white" d="m189 51 112 41-20 7-111-42z" />
        <path class="art-line" d="M169 113v28m15-23v28m15-22v28" />
        <rect class="art-paper" x="302" y="125" width="83" height="53" rx="9" />
        <path class="art-line" d="M314 148h55m-55 13h29" />
      </g>
      <g v-else-if="variant === 'integration'" class="art-scene">
        <rect class="art-main" x="74" y="73" width="107" height="94" rx="14" />
        <rect class="art-paper" x="299" y="73" width="107" height="94" rx="14" />
        <path class="art-line" d="M95 100h64m-64 20h42m-42 20h52m225-40h64m-64 20h42m-42 20h52" />
        <path class="art-route" d="M196 101h82m-12-9 12 9-12 9m12 31h-82m12-9-12 9 12 9" />
      </g>
      <g v-else class="art-scene">
        <rect class="art-side" x="103" y="50" width="285" height="126" rx="12" />
        <rect class="art-paper" x="91" y="38" width="285" height="126" rx="12" />
        <path class="art-line" d="M92 65h283" />
        <circle class="art-accent" cx="109" cy="52" r="3" />
        <circle class="art-accent" cx="121" cy="52" r="3" />
        <path class="art-cross" d="m181 89-24 23 24 22m103-45 24 23-24 22m-45-54-13 62" />
      </g>
    </svg>
    <figcaption>
      <strong>{{ label }}</strong><span>Conceptual illustration</span>
    </figcaption>
  </figure>
</template>
