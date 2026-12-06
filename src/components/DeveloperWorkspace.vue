<script setup lang="ts">
import { ref } from 'vue'
import WorkspaceBlock from './WorkspaceBlock.vue'
const rotation = ref(-24)
</script>
<template>
  <figure class="developer-workspace" aria-labelledby="workspace-caption">
    <div class="workspace-stage" aria-hidden="true">
      <div class="workspace-scene" :style="{ '--workspace-angle': `${rotation}deg` }">
        <WorkspaceBlock
          :width="300"
          :height="14"
          :depth="170"
          :x="10"
          :y="167"
          kind="workspace-desk"
        />
        <WorkspaceBlock
          :width="128"
          :height="84"
          :depth="12"
          :x="69"
          :y="46"
          :z="-30"
          kind="workspace-monitor"
          ><div class="workspace-screen">
            <span>Laravel / REST APIs</span><i></i><i></i><i></i><small>Business workflows</small>
          </div></WorkspaceBlock
        >
        <WorkspaceBlock
          :width="12"
          :height="32"
          :depth="12"
          :x="127"
          :y="130"
          :z="-30"
          kind="workspace-metal"
        />
        <WorkspaceBlock
          :width="64"
          :height="5"
          :depth="40"
          :x="101"
          :y="162"
          :z="-30"
          kind="workspace-metal"
        />
        <WorkspaceBlock
          :width="52"
          :height="96"
          :depth="58"
          :x="235"
          :y="71"
          :z="-24"
          kind="workspace-server"
          ><div class="server-slots">
            <span>MySQL</span><i></i><i></i><i></i><small>Redis</small>
          </div></WorkspaceBlock
        >
        <WorkspaceBlock
          :width="33"
          :height="64"
          :depth="8"
          :x="25"
          :y="103"
          :z="25"
          kind="workspace-phone"
          ><div class="phone-display"><span>Flutter</span><i></i><i></i></div
        ></WorkspaceBlock>
        <WorkspaceBlock
          :width="100"
          :height="4"
          :depth="35"
          :x="86"
          :y="163"
          :z="47"
          kind="workspace-keyboard"
          ><div class="keyboard-marks"></div
        ></WorkspaceBlock>
      </div>
    </div>
    <details class="workspace-explore">
      <summary>Explore the 3D scene</summary>
      <div class="workspace-controls">
        <label for="workspace-rotation"
          >Rotate workspace<input
            id="workspace-rotation"
            v-model.number="rotation"
            type="range"
            min="-42"
            max="18"
            step="1"
            :aria-valuetext="`${rotation} degrees`"
        /></label>
        <button type="button" class="text-link" @click="rotation = -24">Reset</button>
      </div>
    </details>
    <figcaption id="workspace-caption" class="sr-only">
      An original 3D illustration of my toolkit. Use Explore the 3D scene to adjust its angle.
    </figcaption>
  </figure>
</template>
