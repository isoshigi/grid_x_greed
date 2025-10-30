<script setup lang="ts">
import { useCompanyStore } from '@/stores/company'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

const props = defineProps<{ resourceId: string }>()

const companyStore = useCompanyStore()
const { resources, totalProductions, totalConsumptions } = storeToRefs(companyStore)

const resource = computed(() => resources.value[props.resourceId] ?? null)
const totalProductionPerSec = computed(() => totalProductions.value[props.resourceId]?.amount ?? 0)
const totalConsumptionPerSec = computed(() => totalConsumptions.value[props.resourceId]?.amount ?? 0)

</script>

<template>
    <div v-if="resource">
        <h2>{{ resource.type.name }}</h2>
        <p>数量: {{ resource.amount.toFixed(2) }}{{ resource.type.unit }}</p>
        <p>生産量: {{ totalProductionPerSec.toFixed(2) }}{{ resource.type.unit }}/秒</p>
        <p>消費量: {{ totalConsumptionPerSec.toFixed(2) }}{{ resource.type.unit }}/秒</p>
    </div>
</template>

<style scoped></style>