<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { Project } from '../types/portfolio'
defineProps<{
  compact?: boolean
  variant?: Project['visual']
}>()
</script>
<template>
  <div
    class="system-sketch"
    :class="[{ compact }, `sketch-${variant ?? 'health'}`]"
    aria-label="Conceptual workflow illustration"
  >
    <template v-if="!compact">
      <div class="sketch-topline">
        <span><i></i> A CONNECTED WORKFLOW</span><AppIcon name="layers" :size="16" />
      </div>
      <div class="flow-clients">
        <div class="flow-node">
          <AppIcon name="mobile" :size="23" /><span>Flutter app</span
          ><small>Mobile experience</small>
        </div>
        <div class="flow-node">
          <AppIcon name="backend" :size="23" /><span>Web interface</span
          ><small>User workflows</small>
        </div>
      </div>
      <div class="connector connector-double"><span></span><span></span></div>
      <div class="flow-api">
        <div class="flow-api-icon"><AppIcon name="backend" :size="23" /></div>
        <div><strong>Laravel API</strong><small>Validation · Workflow logic</small></div>
        <span class="api-tag">REST</span>
      </div>
      <div class="connector"><span></span></div>
      <div class="flow-services">
        <div>
          <AppIcon name="data" :size="19" /><span>MySQL</span><small>Relational data</small>
        </div>
        <div>
          <AppIcon name="branch" :size="19" /><span>Redis & jobs</span
          ><small>Background work</small>
        </div>
        <div>
          <AppIcon name="cloud" :size="19" /><span>Services</span><small>Integrations</small>
        </div>
      </div>
      <div class="sketch-footer">
        <span class="mono">API ↔ DATA ↔ MOBILE</span><span>Conceptual overview</span>
      </div>
    </template>
    <template v-else-if="variant === 'transport'">
      <div class="mini-ticket">
        <div class="ticket-heading">
          <span>JOURNEY OVERVIEW</span><AppIcon name="arrow" :size="16" />
        </div>
        <div class="ticket-route">
          <strong>RGN</strong><span class="route-line"><i></i><b></b><i></i></span
          ><strong>MDL</strong>
        </div>
        <div class="ticket-bottom">
          <span>Flutter application</span><span>API → App → Release</span>
        </div>
      </div>
      <span class="visual-caption transport-caption">CONCEPTUAL WORKFLOW</span>
    </template>
    <template v-else-if="variant === 'hotel' || variant === 'integration'">
      <div class="mini-integration">
        <div class="integration-node">
          <AppIcon name="backend" :size="27" /><span>{{
            variant === 'hotel' ? 'Laravel' : 'Backend'
          }}</span>
        </div>
        <div class="integration-link">
          <span>REQUEST</span><span>⟶</span><span>⟵</span><span>RESPONSE</span>
        </div>
        <div class="integration-node">
          <AppIcon name="cloud" :size="27" /><span>{{
            variant === 'hotel' ? 'External API' : 'APIs'
          }}</span>
        </div>
      </div>
      <span class="visual-caption">CONCEPTUAL INTEGRATION</span>
    </template>
    <template v-else-if="variant === 'lab'">
      <div class="lab-visual">
        <span class="mono">request_a ──┐</span><span class="mono">request_b ──┴──→ [ seat_01 ]</span
        ><span class="lab-tag">PLANNED EXPERIMENT</span>
      </div>
    </template>
    <template v-else-if="variant === 'commerce'">
      <div class="commerce-visual">
        <AppIcon name="backend" :size="30" /><span>WEB</span><i></i
        ><AppIcon name="data" :size="30" /><span>API</span><i></i
        ><AppIcon name="mobile" :size="30" /><span>APP</span>
      </div>
      <span class="visual-caption">CROSS-LAYER CONTRIBUTIONS</span>
    </template>
    <template v-else>
      <div class="mini-health">
        <div class="health-client"><AppIcon name="mobile" :size="28" /><span>Patient</span></div>
        <div class="health-core">
          <AppIcon name="backend" :size="25" /><span>Laravel API</span
          ><small>Appointment workflows</small>
        </div>
        <div class="health-client"><AppIcon name="mobile" :size="28" /><span>Doctor</span></div>
      </div>
      <span class="visual-caption">CONCEPTUAL WORKFLOW</span>
    </template>
  </div>
</template>
