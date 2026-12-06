<script setup lang="ts">
import { ref } from 'vue'
import { useMascotScene } from '../composables/mascotScene'
const host = ref<HTMLElement | null>(null)
const ready = useMascotScene(host)
</script>

<template>
  <figure class="developer-mascot" aria-labelledby="mascot-caption">
    <div ref="host" class="mascot-stage" :class="{ 'mascot-ready': ready }" aria-hidden="true">
      <svg class="mascot-poster" viewBox="0 0 500 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mascot-shell" x1="0" y1="0" x2="1" y2="1">
            <stop stop-color="#faf1ff" />
            <stop offset=".5" stop-color="#b4a0d4" />
            <stop offset="1" stop-color="#694985" />
          </linearGradient>
          <linearGradient id="mascot-visor">
            <stop stop-color="#241936" />
            <stop offset="1" stop-color="#0e0b17" />
          </linearGradient>
          <radialGradient id="mascot-halo">
            <stop stop-color="#a34cec" stop-opacity=".3" />
            <stop offset="1" stop-color="#a34cec" stop-opacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="250" cy="300" rx="245" ry="250" fill="url(#mascot-halo)" />
        <ellipse cx="250" cy="510" rx="120" ry="15" fill="#08060f" />
        <g stroke="#ac7be4" stroke-width="2">
          <path d="M250 100V66" />
          <circle cx="250" cy="59" r="9" fill="#bdf7ef" />
          <rect x="127" y="171" width="32" height="78" rx="16" fill="#765a9b" />
          <rect x="341" y="171" width="32" height="78" rx="16" fill="#765a9b" />
          <rect x="151" y="101" width="198" height="185" rx="65" fill="url(#mascot-shell)" />
          <rect x="170" y="154" width="160" height="91" rx="34" fill="url(#mascot-visor)" />
          <path
            d="M193 199q15-18 30 0m54 0q15-18 30 0"
            fill="none"
            stroke="#bdf7ef"
            stroke-width="8"
            stroke-linecap="round"
          />
          <path
            d="M237 226q13 10 26 0"
            fill="none"
            stroke="#bdf7ef"
            stroke-width="4"
            stroke-linecap="round"
          />
          <rect x="226" y="285" width="48" height="25" rx="10" fill="#6b4d89" />
          <rect x="175" y="306" width="150" height="146" rx="49" fill="url(#mascot-shell)" />
          <rect x="210" y="337" width="80" height="62" rx="17" fill="url(#mascot-visor)" />
          <path
            d="m236 357-12 11 12 11m28-22 12 11-12 11"
            fill="none"
            stroke="#bdf7ef"
            stroke-width="4"
          />
          <rect
            x="129"
            y="316"
            width="38"
            height="116"
            rx="19"
            fill="url(#mascot-shell)"
            transform="rotate(12 148 374)"
          />
          <rect
            x="333"
            y="302"
            width="38"
            height="116"
            rx="19"
            fill="url(#mascot-shell)"
            transform="rotate(-22 352 360)"
          />
          <rect x="187" y="451" width="50" height="48" rx="18" fill="#78608f" />
          <rect x="263" y="451" width="50" height="48" rx="18" fill="#78608f" />
        </g>
      </svg>
    </div>
    <figcaption id="mascot-caption">Original developer mascot · 3D illustration</figcaption>
  </figure>
</template>
