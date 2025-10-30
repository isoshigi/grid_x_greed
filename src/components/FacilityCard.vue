<script setup lang="ts">
import { useCompanyStore } from '@/stores/company'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

const props = defineProps<{ facilityId: string }>()

const companyStore = useCompanyStore()
const { facilities } = storeToRefs(companyStore)

const facility = computed(() => facilities.value[props.facilityId] ?? null)
</script>

<template>
    <div v-if="facility">
        <h2>{{ facility.name }}</h2>
        <p>数量: {{ facility.amount }}{{ facility.unit }}</p>
        <p>生産量: {{ facility.productionPerSec.amount.toFixed(2) }}{{ facility.productionPerSec.type.unit }}/秒/{{ facility.productionPerSec.type.unit }}</p>
        <p>消費量: {{ facility.consumptionPerSec.amount.toFixed(2) }}{{ facility.consumptionPerSec.type.unit }}/秒/{{ facility.consumptionPerSec.type.unit }}</p>
        <button @click="companyStore.buyFacility(props.facilityId)">購入 {{ facility.price.amount.toFixed(2) }}{{ facility.price.type.unit }}</button>
    </div>
</template>

<style scoped></style>