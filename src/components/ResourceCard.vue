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
  <div v-if="resource" class="card resource-card">
    <h2>{{ resource.type.name }}</h2>
    <div class="resource-info">
      <p><span class="label">数量:</span> <span class="value">{{ resource.amount.toFixed(2) }}{{ resource.type.unit }}</span></p>
      <p class="production"><span class="label">生産量:</span> <span class="value">{{ totalProductionPerSec.toFixed(2) }}{{ resource.type.unit }}/秒</span></p>
      <p class="consumption"><span class="label">消費量:</span> <span class="value">{{ totalConsumptionPerSec.toFixed(2) }}{{ resource.type.unit }}/秒</span></p>
    </div>
  </div>
</template>

<style scoped>
/* Resource Card Theme */
.resource-card {
  border-color: var(--resource-border-color);
  background-color: var(--resource-background-color);
}

/* Title */
h2 {
  font-size: 1.3rem;
  color: var(--resource-title-color);
}

/* Info Section */
.resource-info {
  gap: 0.5rem;
}

/* Production/Consumption Background */
.production {
  background-color: var(--resource-production-color);
}

.consumption {
  background-color: var(--resource-consumption-color);
}
</style>