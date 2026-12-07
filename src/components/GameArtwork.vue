<script setup lang="ts">
import type { GameArtwork } from '../types/game'

defineProps<{ artwork: GameArtwork; name: string }>()
</script>

<template>
  <div class="game-art" :class="`game-art--${artwork}`" role="img" :aria-label="`${name} artwork`">
    <div v-if="artwork === 'codenames'" class="word-grid" aria-hidden="true">
      <span>ORBIT</span><span>CODE</span><span>VIBE</span><span>MAPLE</span><span>LASER</span>
      <span>COMET</span><span>SHIFT</span><span>PIXEL</span><span>NORTH</span><span>QUEST</span>
    </div>
    <div v-else-if="artwork === 'hues'" class="hue-grid" aria-hidden="true">
      <span v-for="cell in 48" :key="cell" />
    </div>
    <div v-else class="connect-grid" aria-hidden="true">
      <span v-for="cell in 42" :key="cell" />
    </div>
    <div class="art-noise" aria-hidden="true" />
  </div>
</template>
