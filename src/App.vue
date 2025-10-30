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
  <TheHeader />
  <ResourceList />
  <FacilityList />
</template>

<style scoped></style>
