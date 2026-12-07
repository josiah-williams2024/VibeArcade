<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import GameGrid from './components/GameGrid.vue'
import { games } from './data/games'
</script>

<template>
  <div id="top" class="relative min-h-screen overflow-hidden bg-[#080b14] text-slate-100">
    <div class="ambient ambient--one" aria-hidden="true" />
    <div class="ambient ambient--two" aria-hidden="true" />
    <AppHeader />
    <main>
      <section class="mx-auto max-w-7xl px-5 pt-20 pb-14 sm:px-8 sm:pt-28 sm:pb-20 lg:px-10">
        <div class="max-w-4xl">
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/8 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-violet-200 uppercase">
            <span class="size-1.5 animate-pulse rounded-full bg-violet-300" aria-hidden="true" /> Games built by Vehikl developers
          </div>
          <h1 class="font-display text-5xl leading-[0.96] font-black tracking-[-0.045em] text-white sm:text-7xl lg:text-8xl">
            Pick a game.<br /><span class="hero-gradient">Bring the vibes.</span>
          </h1>
          <p class="mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">A home for multiplayer games imagined, coded, and played together. Gather your crew and see what we’re building.</p>
        </div>
      </section>
      <section class="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div class="mb-7 flex items-end justify-between gap-4">
          <div>
            <p class="mb-2 text-xs font-bold tracking-[0.18em] text-violet-300 uppercase">The collection</p>
            <h2 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Choose your next game</h2>
          </div>
          <p class="hidden text-sm text-slate-500 sm:block">{{ games.length }} games and counting</p>
        </div>
        <GameGrid :games="games" />
      </section>
    </main>
    <footer class="border-t border-white/8">
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10"><p>Built to play together.</p><p>Vibe Arcade · Vehikl</p></div>
    </footer>
  </div>
</template>
