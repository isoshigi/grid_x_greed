<script setup lang="ts">
import { loadAssets } from "@/util/assetLoader"
import { startTick } from "@/util/tickStarter"
import { onMounted } from "vue"
import ResourceList from "./components/ResourceList.vue"
import FacilityList from "./components/FacilityList.vue"

onMounted(() => {
  loadAssets()
  startTick()
})
</script>

<template>
  <h1>Grid x Greed</h1>
  <ResourceList />
  <FacilityList />
</template>

<style scoped></style>
