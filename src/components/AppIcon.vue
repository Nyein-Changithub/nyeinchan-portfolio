<script setup lang="ts">
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Mail,
  Download,
  Menu,
  X,
  MapPin,
  Code2,
  Database,
  Smartphone,
  Server,
  Check,
  Copy,
  ExternalLink,
  Layers3,
  GitBranch,
  ChevronRight,
  Circle,
  Terminal,
  Send,
} from '@lucide/vue'
const icons = {
  arrow: ArrowUpRight,
  right: ArrowRight,
  left: ArrowLeft,
  github: GitBranch,
  mail: Mail,
  download: Download,
  menu: Menu,
  close: X,
  location: MapPin,
  backend: Code2,
  data: Database,
  mobile: Smartphone,
  cloud: Server,
  check: Check,
  copy: Copy,
  external: ExternalLink,
  layers: Layers3,
  branch: GitBranch,
  chevron: ChevronRight,
  circle: Circle,
  terminal: Terminal,
  send: Send,
}
defineProps<{ name: keyof typeof icons; size?: number }>()
</script>
<template>
  <component :is="icons[name]" :size="size ?? 18" :stroke-width="1.6" aria-hidden="true" />
</template>
