<script setup lang="ts">
import FacilityCard from './FacilityCard.vue'
import { useCompanyStore } from '@/stores/company'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const companyStore = useCompanyStore()
const { facilities } = storeToRefs(companyStore)

const facilityIds = computed(() => {
  const all = facilities.value
  const ownedLevels = Object.values(all)
    .filter(f => (f.amount ?? 0) > 0)
    .map(f => f.level ?? 0)

  const maxOwnedLevel = ownedLevels.length ? Math.max(...ownedLevels) : 0
  const allowedLevel = maxOwnedLevel + 1

  return Object.keys(all).filter(id => (all[id]?.level ?? 0) <= allowedLevel)
})
</script>

<template>
  <div class="list facility-list">
    <h2>施設一覧</h2>
    <div class="facility-cards">
      <FacilityCard
        v-for="facilityId in facilityIds"
        :key="facilityId"
        :facilityId="facilityId"
      />
    </div>
  </div>
</template>

<style scoped>
/* 施設リスト固有のスタイル */
.facility-list h2 {
  color: #2c3e50;
}

.facility-list {
  flex: 1;
  min-width: 0;
}

.facility-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

@media (prefers-color-scheme: dark) {
  .facility-list h2 {
    color: #e0e0e0;
    border-bottom-color: #5dade2;
  }
}
</style>