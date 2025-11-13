<script setup lang="ts">
import ResourceCard from './ResourceCard.vue'
import { useCompanyStore } from '@/stores/company'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const companyStore = useCompanyStore()
const { resources } = storeToRefs(companyStore)

const resourceIds = computed(() => Object.keys(resources.value))
</script>

<template>
  <div class="list resource-list">
    <h2>資源一覧</h2>
    <div class="resource-cards">
      <ResourceCard
        v-for="resourceId in resourceIds"
        :key="resourceId"
        :resourceId="resourceId"
      />
    </div>
  </div>
</template>

<style scoped>
/* List Title */
.resource-list h2 {
  color: var(--text-label-color);
  border-bottom-color: var(--resource-title-color);
}

/* Cards Container */
.resource-cards {
  display: flex;
  flex-direction: column;
}
</style>