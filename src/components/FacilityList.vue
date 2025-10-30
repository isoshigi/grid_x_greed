<script setup lang="ts">
import FacilityCard from './FacilityCard.vue'
import { useCompanyStore } from '@/stores/company'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const companyStore = useCompanyStore()
const { facilities } = storeToRefs(companyStore)

const facilityIds = computed(() => Object.keys(facilities.value))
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