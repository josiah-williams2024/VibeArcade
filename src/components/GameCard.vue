<script setup lang="ts">
import type { Game } from '../types/game'
import GameArtwork from './GameArtwork.vue'
import StatusBadge from './StatusBadge.vue'

defineProps<{ game: Game }>()
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/9 bg-slate-900/65 shadow-[0_18px_80px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-300/20 hover:bg-slate-900/85">
    <GameArtwork :artwork="game.artwork" :name="game.name" />
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="mb-4 flex items-start justify-between gap-3">
        <div>
          <p class="mb-1 text-xs font-semibold tracking-[0.16em] text-violet-300 uppercase">{{ game.playerCount }}</p>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white">{{ game.name }}</h2>
        </div>
        <StatusBadge :status="game.status" />
      </div>
      <p class="mb-6 flex-1 text-sm leading-6 text-slate-400">{{ game.description }}</p>
      <div class="flex items-center gap-3 border-t border-white/8 pt-4">
        <a v-if="game.playUrl" class="inline-flex flex-1 items-center justify-center rounded-xl bg-violet-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-violet-300" :href="game.playUrl" target="_blank" rel="noreferrer">
          Play game <span class="ml-1" aria-hidden="true">↗</span>
        </a>
        <span v-else class="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-500">Launch link pending</span>
        <a v-if="game.repositoryUrl" class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 text-lg text-slate-300 transition hover:border-white/20 hover:bg-white/8 hover:text-white" :href="game.repositoryUrl" target="_blank" rel="noreferrer" :aria-label="`View ${game.name} source code on GitHub`" title="View source code">
          <span aria-hidden="true">⌘</span>
        </a>
      </div>
    </div>
  </article>
</template>
