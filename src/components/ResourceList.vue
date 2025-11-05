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
/* 資源リスト固有のスタイル */
.resource-list h2 {
  color: #2c3e50;
}

.resource-cards {
  display: flex;
  flex-direction: column;
}

@media (prefers-color-scheme: dark) {
  .resource-list h2 {
    color: #e0e0e0;
    border-bottom-color: #2ecc71;
  }
}
</style>