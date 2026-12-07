<script setup lang="ts">
import type { Game } from '../types/game'
import GameCard from './GameCard.vue'

defineProps<{ games: Game[] }>()
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <GameCard v-for="game in games" :key="game.id" :game="game" />
  </div>
</template>
