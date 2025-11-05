<script setup lang="ts">
import { loadAssets } from '@/util/assetLoader'
import { startTick } from '@/util/tickStarter'

function restart() {
  loadAssets()
  startTick()
}

</script>

<template>
  <div class="game-over-overlay">
    <div class="game-over-popup">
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
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.game-over-popup {
  background: #fff;
  padding: 2rem 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  text-align: center;
}
</style>
