<script setup lang="ts">
import type { GameStatus } from '../types/game'

defineProps<{ status: GameStatus }>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-bold tracking-[0.12em] uppercase" :class="status === 'available' ? 'border-emerald-300/20 bg-emerald-300/10 text-emerald-200' : 'border-white/10 bg-slate-950/40 text-slate-300'">
    <span class="size-1.5 rounded-full" :class="status === 'available' ? 'bg-emerald-300' : 'bg-slate-500'" aria-hidden="true" />
    {{ status === 'available' ? 'Ready to play' : 'Coming soon' }}
  </span>
</template>
