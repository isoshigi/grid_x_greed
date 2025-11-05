<script setup lang="ts">
import { loadAssets } from "@/util/assetLoader"
import { startTick } from "@/util/tickStarter"
import { onMounted } from "vue"
import TheHeader from "./components/TheHeader.vue"
import ResourceList from "./components/ResourceList.vue"
import FacilityList from "./components/FacilityList.vue"
import GameOverPopUp from "./components/GameOverPopUp.vue"
import { useGameStore } from "@/stores"

const gameStore = useGameStore()

onMounted(() => {
  loadAssets()
  startTick()
})
</script>

<template>
  <TheHeader class="header" />
  <div class="game">
    <ResourceList class="resource-list" />
    <div class="divider"></div>
    <FacilityList class="facility-list" />
  </div>
  <GameOverPopUp v-if="gameStore.isGameOver" />
</template>

<style>
:root {
  --text-label-color: #2c3e50;
  --text-value-color: #34495e;
  --list-background: #f8f9fa;
}

body {
  background-color: #fff;
  color: #2c3e50;
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
}

.game {
  display: flex;
  min-height: calc(100vh - 80px);
  max-height: calc(100vh - 80px);
}

.resource-list {
  flex: 0 0 30%;
  min-width: 0;
  max-width: none;
}

.facility-list {
  flex: 0 0 70%;
  min-width: 0;
  max-width: none;
}

/* 共通リストスタイル */
.list {
  padding: 1.5rem;
  overflow-y: auto;
  box-sizing: border-box;
  background-color: var(--list-background);
  min-width: 0;
}

.list h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid currentColor;
}

/* 共通カードスタイル */
.card {
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  border: 2px solid;
  display: flex;
  flex-direction: column;
}

.card h2,
.card h3 {
  font-weight: bold;
  margin-bottom: 0.8rem;
  border-bottom: 2px solid currentColor;
  padding-bottom: 0.3rem;
}

/* 共通の情報表示エリア */
.card > div:not(.card):first-of-type {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

/* 共通の統計行 */
.card p {
  display: flex;
  justify-content: space-between;
  padding: 0.3rem;
  font-size: 0.9rem;
}

.card .label {
  font-weight: bold;
  color: var(--text-label-color);
}

.card .value {
  color: var(--text-value-color);
  font-family: monospace;
}

/* 共通の生産・消費スタイル */
.card .production {
  border-left: 3px solid #2ecc71;
  padding-left: 0.5rem;
}

.card .consumption {
  border-left: 3px solid #e74c3c;
  padding-left: 0.5rem;
}

/* 共通ボタンスタイル */
.card button {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid;
  border-radius: 6px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
}

.card button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.card button:active {
  transform: translateY(0);
}

.card button .button-text {
  font-size: 1rem;
}

.card button .price {
  font-family: monospace;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.divider {
  width: 2px;
  background-color: #d3d3d3;
  margin: 0 0.5rem;
  height: auto;
}

@media (prefers-color-scheme: dark) {
  :root {
    --text-label-color: #e0e0e0;
    --text-value-color: #b0b0b0;
    --list-background: #2d2d2d;
  }

  body {
    background-color: #1a1a1a;
    color: #e0e0e0;
  }

  .game {
    background-color: #1a1a1a;
  }

  .divider {
    background-color: #444;
  }

  .card {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    color: #e0e0e0;
  }

  .card button:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  }
}

@media (max-width: 768px) {
  .game {
    flex-direction: column;
    max-height: none;
  }

  .divider {
    width: 100%;
    height: 2px;
    margin: 1rem 0;
  }

  .list {
    width: 100%;
    min-width: 0;
    max-width: none;
  }

  .resource-list,
  .facility-list {
    flex: unset;
    max-width: none;
    min-width: 0;
  }
}
</style>
