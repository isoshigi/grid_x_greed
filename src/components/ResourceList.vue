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
    <div>
        <h2>資源一覧</h2>
        <ResourceCard
            v-for="resourceId in resourceIds"
            :key="resourceId"
            :resourceId="resourceId"
        />
    </div>
</template>

<style scoped></style>