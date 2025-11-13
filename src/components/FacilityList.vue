<script setup lang="ts">
import FacilityCard from './FacilityCard.vue'
import { useCompanyStore } from '@/stores/company'
import { storeToRefs } from 'pinia'

const companyStore = useCompanyStore()
const { facilityIds } = storeToRefs(companyStore)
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
/* Facility List Container */
.facility-list {
  flex: 1;
  min-width: 0;
}

/* List Title */
.facility-list h2 {
  color: var(--text-label-color);
  border-bottom-color: var(--facility-title-color);
}

/* Cards Grid */
.facility-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1.5rem;
}
</style>