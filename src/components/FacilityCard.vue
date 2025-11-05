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
.facility-card {
  border: 2px solid #3498db;
  background-color: #ebf5fb;
  display: flex;
  flex-direction: column;
}

h3 {
  font-size: 1.2rem;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 0.8rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.3rem;
}

.facility-info {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
  flex-grow: 1;
}

p {
  display: flex;
  justify-content: space-between;
  padding: 0.3rem;
  font-size: 0.9rem;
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
  background-color: rgba(46, 204, 113, 0.15);
  border-left: 3px solid #2ecc71;
  padding-left: 0.5rem;
}

.consumption {
  background-color: rgba(231, 76, 60, 0.15);
  border-left: 3px solid #e74c3c;
  padding-left: 0.5rem;
}

.buy-button {
  width: 100%;
  padding: 0.8rem;
  background-color: #ebf5fb;
  color: #3498db;
  border: 2px solid #3498db;
  border-radius: 6px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
}

.buy-button:hover {
  background-color: #d6eaf8;
  border-color: #2980b9;
  color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.buy-button:active {
  transform: translateY(0);
}

.button-text {
  font-size: 1rem;
}

.price {
  font-family: monospace;
  background-color: rgba(0, 0, 0, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

@media (prefers-color-scheme: dark) {
  .facility-card {
    background-color: #2d4458;
    border-color: #5dade2;
  }

  h3 {
    color: #5dade2;
    border-bottom-color: #5dade2;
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

  .buy-button {
    background-color: #2d4458;
    border-color: #5dade2;
    color: #5dade2;
  }

  .buy-button:hover {
    background-color: #5dade2;
    color: #2d4458;
  }

  .price {
    background-color: rgba(0, 0, 0, 0.3);
  }
}
</style>