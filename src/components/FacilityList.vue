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
  <div>
    <h2>施設一覧</h2>
    <FacilityCard
      v-for="facilityId in facilityIds"
      :key="facilityId"
      :facilityId="facilityId"
    />
  </div>
</template>

<style scoped></style>