<script setup lang="ts">
import { useCompanyStore } from '@/stores/company'
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

const props = defineProps<{ facilityId: string; show: boolean }>()
const emit = defineEmits(['close'])

const companyStore = useCompanyStore()
const { facilities } = storeToRefs(companyStore)
const facility = computed(() => facilities.value[props.facilityId] ?? null)

function handleUpgrade(upgradeId: string) {
  companyStore.upgradeFacility(props.facilityId, upgradeId)
  emit('close')
}
</script>

<template>
  <div v-if="show && facility" class="upgrade-popup-overlay">
    <div class="card facility-card upgrade-popup">
      <h3 class="upgrade-title">アップグレード選択</h3>
      <ul class="upgrade-list">
        <li v-for="upgrade in facility.upgrades" :key="upgrade.id" class="upgrade-item">
          <div class="upgrade-info">
            <span class="upgrade-name">{{ upgrade.name }}</span>
            <span class="upgrade-type">
              ({{ upgrade.Type === 'increaseProduction' ? '生産増加' : '消費減少' }})
            </span>
            <span class="upgrade-factor">x{{ upgrade.factor }}</span>
          </div>
          <div class="upgrade-action">
            <span class="upgrade-price price">
              価格: {{ upgrade.price.amount.toFixed(2) }}{{ upgrade.price.type.unit }}
            </span>
            <button @click="handleUpgrade(upgrade.id)" class="buy-button">
              <span class="button-text">Upgrade</span>
            </button>
          </div>
        </li>
      </ul>
      <button @click="emit('close')" class="buy-button close-button">
        <span class="button-text">閉じる</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Overlay */
.upgrade-popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--overlay-background, rgba(0, 0, 0, 0.2));
  z-index: 9999;
}

/* Popup Container */
.upgrade-popup {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 340px;
  max-width: 420px;
  padding: 1.5rem 1.2rem;
  border: 2px solid var(--facility-border-color);
  border-radius: 8px;
  background-color: var(--facility-background-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}

/* Title */
.upgrade-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1.2rem;
  padding-bottom: 0.3rem;
  border-bottom: 2px solid currentColor;
  color: var(--facility-title-color);
  text-align: center;
}

/* Upgrade List */
.upgrade-list {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 0;
  margin: 0 0 1.2rem 0;
  list-style: none;
}

/* Upgrade Item */
.upgrade-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.2rem;
  padding: 0.7rem;
  border: 2px solid var(--facility-border-color);
  border-radius: 8px;
  background-color: var(--facility-background-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  font-size: 1rem;
}

/* Upgrade Info Section */
.upgrade-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 1;
  min-width: 0;
}

.upgrade-name {
  font-size: 1.05rem;
  font-weight: bold;
  margin-bottom: 0.1rem;
}

.upgrade-type,
.upgrade-factor {
  font-size: 0.95rem;
  color: #888888;
  margin-left: 0;
}

/* Upgrade Action Section */
.upgrade-action {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.4rem;
  min-width: 120px;
}

.upgrade-price {
  min-width: 90px;
  padding: 0.2rem 0.7rem;
  margin-bottom: 0.2rem;
  border-radius: 4px;
  background-color: var(--facility-price-background);
  font-size: 0.98rem;
  text-align: right;
}

/* Buttons */
.buy-button {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 80px;
  max-width: 120px;
  padding: 0.3rem 0.7rem;
  border: 2px solid var(--facility-button-border);
  border-radius: 6px;
  background-color: var(--facility-button-background);
  color: var(--facility-button-color);
  font-size: 0.98rem;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
}

.buy-button:hover {
  background-color: var(--facility-button-hover-background);
  color: var(--facility-button-hover-color);
  border-color: var(--facility-button-hover-border);
}

.close-button {
  width: 100%;
  max-width: 160px;
  margin-top: 1.2rem;
  margin-left: 0;
  align-self: center;
  font-size: 1rem;
}

/* Price Display */
.price {
  background-color: var(--facility-price-background);
}

/* Responsive Design - Mobile */
@media (max-width: 600px) {
  .upgrade-popup {
    min-width: 90vw;
    max-width: 98vw;
    padding: 1rem 0.5rem;
  }
  
  .upgrade-title {
    font-size: 1rem;
  }
  
  .upgrade-item {
    padding: 0.4rem 0.2rem;
    gap: 0.7rem;
    font-size: 0.95rem;
  }
  
  .close-button {
    max-width: 100vw;
    font-size: 0.95rem;
  }
}
</style>
