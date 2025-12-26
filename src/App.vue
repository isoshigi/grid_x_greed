<script setup lang="ts">
import { useAssetLoader } from "@/composable/useAssetLoader"
import { useGameTick } from "@/composable/useGameTick"
import { onMounted } from "vue"
import TheHeader from "./components/TheHeader.vue"
import ResourceList from "./components/ResourceList.vue"
import FacilityList from "./components/FacilityList.vue"
import GameOverPopUp from "./components/GameOverPopUp.vue"
import BillRainBackground from "./components/BillRainBackground.vue"
import FloodLightBackground from "./components/FloodLightBackground.vue"
import { useGameStore } from "@/stores"

const gameStore = useGameStore()
const { loadAssets } = useAssetLoader()
const { startTick } = useGameTick()

onMounted(() => {
  loadAssets()
  startTick()
})
</script>

<template>
  <div class="app-root">
    <TheHeader class="header" />
    <div class="game">
      <div class="resource-list-area">
        <FloodLightBackground class="flood-light-bg" />
        <BillRainBackground class="bill-rain-bg" />
        <ResourceList class="resource-list" />
      </div>
      <div class="divider"></div>
      <FacilityList class="facility-list" />
    </div>
    <GameOverPopUp v-if="gameStore.isGameOver" />
  </div>
</template>

<style>
/* ==========================================================================
   CSS Variables - Light Mode
   ========================================================================== */
:root {
  /* Base Colors */
  --body-background-color: #f5f5f5;
  --body-text-color: #2c3e50;
  --text-label-color: #2c3e50;
  --text-value-color: #34495e;
  --divider-color: #d3d3d3;
  --overlay-background: rgba(0, 0, 0, 0.2);
  
  /* Header Colors */
  --header-background-color: #1a1a1a;
  --header-border-color: #444;
  --header-text-color: #ffffff;
  
  /* Header - Hamburger Menu */
  --hamburger-background-color: #2d4458;
  --hamburger-color: #5dade2;
  --hamburger-border-color: #5dade2;
  --hamburger-hover-background: #5dade2;
  --hamburger-hover-color: #2d4458;
  
  /* Header - Navigation Buttons */
  --nav-button-background: #1a2230;
  --nav-button-color: #5dade2;
  --nav-button-border: #5dade2;
  --nav-button-hover-background: #5dade2;
  --nav-button-hover-color: #2d4458;
  --nav-button-hover-border: #5dade2;
  
  /* Facility Colors */
  --facility-border-color: #3498db;
  --facility-background-color: #ebf5fb;
  --facility-title-color: #3498db;
  --facility-production-color: rgba(46, 204, 113, 0.15);
  --facility-consumption-color: rgba(231, 76, 60, 0.15);
  --facility-price-background: rgba(0, 0, 0, 0.1);
  
  /* Facility - Buttons */
  --facility-button-background: #ebf5fb;
  --facility-button-color: #3498db;
  --facility-button-border: #3498db;
  --facility-button-hover-background: #d6eaf8;
  --facility-button-hover-color: #2980b9;
  --facility-button-hover-border: #2980b9;
  
  /* Resource Colors */
  --resource-border-color: #27ae60;
  --resource-background-color: #ecf9f2;
  --resource-title-color: #27ae60;
  --resource-production-color: rgba(46, 204, 113, 0.1);
  --resource-consumption-color: rgba(231, 76, 60, 0.1);
  
  /* Game Over Colors */
  --gameover-border-color: #e74c3c;
  --gameover-background-color: #fdecea;
  --gameover-text-color: #c0392b;
  --gameover-title-color: #e74c3c;
  
  /* Game Over - Buttons */
  --gameover-button-background: #fdecea;
  --gameover-button-color: #e74c3c;
  --gameover-button-border: #e74c3c;
  --gameover-button-hover-background: #f8d7da;
  --gameover-button-hover-color: #c0392b;
  --gameover-button-hover-border: #c0392b;
}

/* ==========================================================================
   Base Styles
   ========================================================================== */
body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  background-color: var(--body-background-color);
  color: var(--body-text-color);
}

/* ==========================================================================
   Layout
   ========================================================================== */
.app-root {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-height: 100vh;
  overflow: hidden;
}

.header {
  flex: 0 0 auto;
  z-index: 100;
}

.game {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  max-height: none;
  z-index: 1;
}

/* Resource List Area with Background Effects */
.resource-list-area {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 0 30%;
  min-width: 0;
  max-width: none;
}

.flood-light-bg,
.bill-rain-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.flood-light-bg {
  z-index: -1;
}

.bill-rain-bg {
  z-index: 0;
}

.resource-list {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;
  min-width: 0;
  z-index: 1;
}

.facility-list {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;
  min-width: 0;
}

.divider {
  width: 2px;
  height: auto;
  margin: 0 0.5rem;
  background-color: var(--divider-color);
}

/* ==========================================================================
   Common Components - Lists
   ========================================================================== */
.list {
  padding: 1.5rem;
  overflow-y: auto;
  box-sizing: border-box;
  min-width: 0;
  height: 100%;
}

.list h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid currentColor;
}

/* ==========================================================================
   Common Components - Cards
   ========================================================================== */
.card {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 2px solid;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

/* Card Headers */
.card h2,
.card h3 {
  font-weight: bold;
  margin-bottom: 0.8rem;
  padding-bottom: 0.3rem;
  border-bottom: 2px solid currentColor;
}

/* Card Content Area */
.card > div:not(.card):first-of-type {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

/* Card Info Rows */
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
  font-family: monospace;
  color: var(--text-value-color);
}

/* Production and Consumption Indicators */
.card .production {
  padding-left: 0.5rem;
  border-left: 3px solid #2ecc71;
}

.card .consumption {
  padding-left: 0.5rem;
  border-left: 3px solid #e74c3c;
}

/* ==========================================================================
   Common Components - Buttons
   ========================================================================== */
.card button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0.8rem;
  border: 2px solid;
  border-radius: 6px;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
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
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-family: monospace;
}

/* ==========================================================================
   Dark Mode
   ========================================================================== */
@media (prefers-color-scheme: dark) {
  :root {
    /* Base Colors */
    --body-background-color: #1a1a1a;
    --body-text-color: #e0e0e0;
    --text-label-color: #e0e0e0;
    --text-value-color: #b0b0b0;
    --divider-color: #444444;
    
    /* Facility Colors */
    --facility-background-color: #1a2230;
    --facility-border-color: #5dade2;
    --facility-title-color: #5dade2;
    --facility-production-color: rgba(46, 204, 113, 0.2);
    --facility-consumption-color: rgba(231, 76, 60, 0.2);
    --facility-price-background: rgba(0, 0, 0, 0.3);
    
    /* Facility - Buttons */
    --facility-button-background: #1a2230;
    --facility-button-color: #5dade2;
    --facility-button-border: #5dade2;
    --facility-button-hover-background: #5dade2;
    --facility-button-hover-color: #2d4458;
    --facility-button-hover-border: #5dade2;
    
    /* Resource Colors */
    --resource-background-color: #1c2a1f;
    --resource-border-color: #2ecc71;
    --resource-title-color: #2ecc71;
    --resource-production-color: rgba(46, 204, 113, 0.2);
    --resource-consumption-color: rgba(231, 76, 60, 0.2);
    
    /* Game Over Colors */
    --gameover-background-color: #2a181b;
    --gameover-border-color: #e74c3c;
    --gameover-text-color: #e74c3c;
    --gameover-title-color: #e74c3c;
    
    /* Game Over - Buttons */
    --gameover-button-background: #2a181b;
    --gameover-button-color: #e74c3c;
    --gameover-button-border: #e74c3c;
    --gameover-button-hover-background: #e74c3c;
    --gameover-button-hover-color: #2a181b;
    --gameover-button-hover-border: #e74c3c;
  }

  /* Dark Mode Adjustments */
  .card {
    color: #e0e0e0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .card button:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  }
}

/* ==========================================================================
   Responsive Design - Mobile
   ========================================================================== */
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
