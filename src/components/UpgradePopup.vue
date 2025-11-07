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
    <div class="upgrade-popup">
      <h4>アップグレード選択</h4>
      <ul>
        <li v-for="upgrade in facility.upgrades" :key="upgrade.id" class="upgrade-item">
          <span class="upgrade-name">{{ upgrade.name }}</span>
          <span class="upgrade-type">({{ upgrade.Type === 'increaseProduction' ? '生産増加' : '消費減少' }})</span>
          <span class="upgrade-factor">x{{ upgrade.factor }}</span>
          <span class="upgrade-price">価格: {{ upgrade.price.amount.toFixed(2) }}{{ upgrade.price.type.unit }}</span>
          <button @click="handleUpgrade(upgrade.id)">実行</button>
        </li>
      </ul>
      <button @click="emit('close')">閉じる</button>
    </div>
  </div>
</template>

<style scoped>
</style>
