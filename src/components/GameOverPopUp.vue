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
.game-over-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: var(--overlay-background);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.game-over-card {
  border-radius: 8px;
  padding: 2rem 3rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  text-align: center;
  border: 2px solid var(--gameover-border-color);
  background-color: var(--gameover-background-color);
  color: var(--gameover-text-color);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.game-over-card h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  border-bottom: 3px solid var(--gameover-title-color);
  padding-bottom: 0.5rem;
  color: var(--gameover-title-color);
}

.game-over-card button {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid var(--gameover-button-border);
  border-radius: 6px;
  font-weight: bold;
  background-color: var(--gameover-button-background);
  color: var(--gameover-button-color);
  transition: all 0.3s ease;
  margin-top: 1rem;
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
