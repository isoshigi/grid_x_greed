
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
/* 施設カード固有のスタイル */
.facility-card {
  border-color: #3498db;
  background-color: #ebf5fb;
}

h3 {
  font-size: 1.2rem;
  color: #3498db;
}

.facility-info {
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.production {
  background-color: rgba(46, 204, 113, 0.15);
}

.consumption {
  background-color: rgba(231, 76, 60, 0.15);
}

.buy-button {
  background-color: #ebf5fb;
  color: #3498db;
  border-color: #3498db;
}

.buy-button:hover {
  background-color: #d6eaf8;
  border-color: #2980b9;
  color: #2980b9;
}

.price {
  background-color: rgba(0, 0, 0, 0.1);
}

@media (prefers-color-scheme: dark) {
  .facility-card {
    background-color: #1a2230; /* より暗い色に変更 */
    border-color: #5dade2;
  }

  h3 {
    color: #5dade2;
  }

  .production {
    background-color: rgba(46, 204, 113, 0.2);
  }

  .consumption {
    background-color: rgba(231, 76, 60, 0.2);
  }

  .buy-button {
    background-color: #1a2230; /* より暗い色に変更 */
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