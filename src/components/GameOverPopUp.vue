<script setup lang="ts">
import { loadAssets } from '@/composable/assetLoader'
import { startTick } from '@/composable/tickStarter'

function restart() {
  loadAssets()
  startTick()
}

</script>

<template>
  <div class="game-over-overlay">
    <div class="card game-over-card">
      <h2>ゲームオーバー</h2>
      <button @click="restart">最初から</button>
    </div>
  </div>
</template>

<style scoped>
/* Overlay */
.game-over-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--overlay-background);
  z-index: 9999;
}

/* Game Over Card */
.game-over-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 3rem;
  border: 2px solid var(--gameover-border-color);
  border-radius: 8px;
  background-color: var(--gameover-background-color);
  color: var(--gameover-text-color);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  text-align: center;
}

/* Title */
.game-over-card h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid var(--gameover-title-color);
  color: var(--gameover-title-color);
}

/* Restart Button */
.game-over-card button {
  width: 100%;
  padding: 0.8rem;
  margin-top: 1rem;
  border: 2px solid var(--gameover-button-border);
  border-radius: 6px;
  background-color: var(--gameover-button-background);
  color: var(--gameover-button-color);
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
}

.game-over-card button:hover {
  background-color: var(--gameover-button-hover-background);
  color: var(--gameover-button-hover-color);
  border-color: var(--gameover-button-hover-border);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.game-over-card button:active {
  transform: translateY(0);
}
</style>
