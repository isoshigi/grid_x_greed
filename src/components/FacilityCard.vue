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
  <div v-if="facility" class="card facility-card">
    <h3>{{ facility.name }}</h3>
    <div class="facility-info">
      <p><span class="label">所有数:</span> <span class="value">{{ facility.amount }}{{ facility.unit }}</span></p>
      <p class="production"><span class="label">生産:</span> <span class="value">{{ facility.productionPerSec.amount.toFixed(2) }}{{ facility.productionPerSec.type.unit }}/秒</span></p>
      <p class="consumption"><span class="label">消費:</span> <span class="value">{{ facility.consumptionPerSec.amount.toFixed(2) }}{{ facility.consumptionPerSec.type.unit }}/秒</span></p>
    </div>
    <button @click="companyStore.buyFacility(props.facilityId)" class="buy-button">
      <span class="button-text">購入</span>
      <span class="price">{{ facility.price.amount.toFixed(2) }}{{ facility.price.type.unit }}</span>
    </button>
  </div>
</template>

<style scoped>
/* 施設カード固有のスタイル */
.facility-card {
  border-color: var(--facility-border-color);
  background-color: var(--facility-background-color);
}

h3 {
  font-size: 1.2rem;
  color: var(--facility-title-color);
}

.facility-info {
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.production {
  background-color: var(--facility-production-color);
}

.consumption {
  background-color: var(--facility-consumption-color);
}

.buy-button {
  background-color: var(--facility-button-background);
  color: var(--facility-button-color);
  border-color: var(--facility-button-border);
}

.buy-button:hover {
  background-color: var(--facility-button-hover-background);
  border-color: var(--facility-button-hover-border);
  color: var(--facility-button-hover-color);
}

.price {
  background-color: var(--facility-price-background);
}
</style>