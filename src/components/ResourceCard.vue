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
.resource-card {
  border: 2px solid #27ae60;
  background-color: #ecf9f2;
}

h2 {
  font-size: 1.3rem;
  font-weight: bold;
  color: #27ae60;
  margin-bottom: 0.8rem;
  border-bottom: 2px solid #27ae60;
  padding-bottom: 0.3rem;
}

.resource-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

p {
  display: flex;
  justify-content: space-between;
  padding: 0.3rem;
}

.label {
  font-weight: bold;
  color: #2c3e50;
}

.value {
  color: #34495e;
  font-family: monospace;
}

.production {
  background-color: rgba(46, 204, 113, 0.1);
  border-left: 3px solid #2ecc71;
  padding-left: 0.5rem;
}

.consumption {
  background-color: rgba(231, 76, 60, 0.1);
  border-left: 3px solid #e74c3c;
  padding-left: 0.5rem;
}

@media (prefers-color-scheme: dark) {
  .resource-card {
    background-color: #2a4d35;
    border-color: #2ecc71;
  }

  h2 {
    color: #2ecc71;
    border-bottom-color: #2ecc71;
  }

  .label {
    color: #e0e0e0;
  }

  .value {
    color: #b0b0b0;
  }

  .production {
    background-color: rgba(46, 204, 113, 0.2);
  }

  .consumption {
    background-color: rgba(231, 76, 60, 0.2);
  }
}
</style>