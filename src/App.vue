<script setup lang="ts">
import { loadAssets } from "@/util/assetLoader"
import { startTick } from "@/util/tickStarter"
import { onMounted } from "vue"
import TheHeader from "./components/TheHeader.vue"
import ResourceList from "./components/ResourceList.vue"
import FacilityList from "./components/FacilityList.vue"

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
</template>

<style>
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #e0e0e0;
  }

  .game {
    background-color: #1a1a1a;
  }

  .list {
    background-color: #2d2d2d;
  }

  .divider {
    background-color: #444;
  }

  .card {
    background-color: #3a3a3a;
    color: #e0e0e0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }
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

.list {
  padding: 1.5rem;
  overflow-y: auto;
  box-sizing: border-box;
}

.divider {
  width: 2px;
  background-color: #d3d3d3;
  margin: 0 0.5rem;
  height: auto;
}

.card {
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  background-color: #fff;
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
