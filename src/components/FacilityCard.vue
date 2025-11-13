<script setup lang="ts">
import { useCompanyStore } from '@/stores/company'
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import UpgradePopup from './UpgradePopup.vue'

const props = defineProps<{ facilityId: string }>()

const companyStore = useCompanyStore()
const { facilities } = storeToRefs(companyStore)

const facility = computed(() => facilities.value[props.facilityId] ?? null)

const showUpgradePopUp = ref(false)
function openUpgradePopUp() {
  showUpgradePopUp.value = true
}
function closeUpgradePopUp() {
  showUpgradePopUp.value = false
}
</script>

<template>
  <div v-if="facility" class="card facility-card">
    <h3>{{ facility.name }}</h3>
    <div class="facility-info">
      <p><span class="label">所有数:</span> <span class="value">{{ facility.amount }}{{ facility.unit }}</span></p>
      <p class="production"><span class="label">生産:</span> <span class="value">{{ facility.productionPerSec.amount.toFixed(2) }}{{ facility.productionPerSec.type.unit }}/秒</span></p>
      <p class="consumption"><span class="label">消費:</span> <span class="value">{{ facility.consumptionPerSec.amount.toFixed(2) }}{{ facility.consumptionPerSec.type.unit }}/秒</span></p>
    </div>
    <div style="display: flex; gap: 0.5rem;">
      <button @click="companyStore.buyFacility(props.facilityId)" class="buy-button">
        <span class="button-text">購入</span>
        <span class="price">{{ facility.price.amount.toFixed(2) }}{{ facility.price.type.unit }}</span>
      </button>
      <button @click="openUpgradePopUp" class="upgrade-button">
        <span class="button-text">Upgrade</span>
      </button>
    </div>
    <UpgradePopup :facilityId="props.facilityId" :show="showUpgradePopUp" @close="closeUpgradePopUp" />
  </div>
</template>

<style scoped>
/* Facility Card Theme */
.facility-card {
  border-color: var(--facility-border-color);
  background-color: var(--facility-background-color);
}

/* Title */
h3 {
  font-size: 1.2rem;
  color: var(--facility-title-color);
}

/* Info Section */
.facility-info {
  gap: 0.4rem;
  margin-bottom: 1rem;
}

/* Production/Consumption Background */
.production {
  background-color: var(--facility-production-color);
}

.consumption {
  background-color: var(--facility-consumption-color);
}

/* Buttons */
.buy-button,
.upgrade-button {
  background-color: var(--facility-button-background);
  color: var(--facility-button-color);
  border-color: var(--facility-button-border);
}

.buy-button:hover,
.upgrade-button:hover {
  background-color: var(--facility-button-hover-background);
  color: var(--facility-button-hover-color);
  border-color: var(--facility-button-hover-border);
}

/* Price Display */
.price {
  background-color: var(--facility-price-background);
}
</style>