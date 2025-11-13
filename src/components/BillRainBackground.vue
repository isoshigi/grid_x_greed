<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"

const CURRENCY_ID = "currency"

// windowサイズ→親要素サイズ取得
const containerRef = ref<HTMLElement | null>(null)
const viewBoxWidth = ref(0)
const viewBoxHeight = ref(0)

type Bill = {
  id: number
  x: number
  y: number
  scale: number
  rotation: number
  opacity: number
}

const companyStore = useCompanyStore()
const { totalProductions } = storeToRefs(companyStore)

const rainIntensity = computed(() => {
  const total = totalProductions.value[CURRENCY_ID]?.amount ?? 0
  const base = total > 0 ? Math.log10(total + 1) : 0
  return Math.min(1, Math.max(0, base / 24))
})

const billCount = computed(() => {
  const min = 0
  const max = 240
  if ((totalProductions.value[CURRENCY_ID]?.amount ?? 0) === 0) return 0
  return Math.round(min + (max - min) * rainIntensity.value)
})

const bills = ref<Bill[]>([])
const animationFrameId = ref<number | null>(null)

function updateViewBoxSize() {
  if (containerRef.value) {
    viewBoxWidth.value = containerRef.value.offsetWidth
    viewBoxHeight.value = containerRef.value.offsetHeight
  }
}

function reseedBills() {
  const count = billCount.value
  const next: Bill[] = []
  for (let i = 0; i < count; i++) {
    next.push({
      id: i,
      x: Math.random() * viewBoxWidth.value,
      y: Math.random() * viewBoxHeight.value,
      scale: 0.25 + Math.random() * 0.5,
      rotation: Math.random() * 360,
      opacity: 0.25 + Math.random() * 0.35,
    })
  }
  bills.value = next
}

const scrollOffset = ref(0)

function animate() {
  const speedBase = 0.4
  const speedScale = 4
  const speed = speedBase + speedScale * rainIntensity.value

  scrollOffset.value += speed
  if (scrollOffset.value >= viewBoxHeight.value) {
    scrollOffset.value -= viewBoxHeight.value
  }

  animationFrameId.value = requestAnimationFrame(animate)
}

onMounted(() => {
  updateViewBoxSize()
  window.addEventListener("resize", updateViewBoxSize)
  reseedBills()
  animationFrameId.value = requestAnimationFrame(animate)
})

onUnmounted(() => {
  window.removeEventListener("resize", updateViewBoxSize)
  if (animationFrameId.value != null) {
    cancelAnimationFrame(animationFrameId.value)
  }
})

watch(
  billCount,
  (newCount, oldCount) => {
    if (newCount === oldCount) return
    const current = bills.value.slice(0, newCount)
    while (current.length < newCount) {
      const i = current.length
      current.push({
        id: i,
        x: Math.random() * viewBoxWidth.value,
        y: Math.random() * viewBoxHeight.value,
        scale: 0.1 + Math.random() * 0.1,
        rotation: Math.random() * 360,
        opacity: 0.25 + Math.random() * 0.35,
      })
    }
    bills.value = current
  },
  { flush: "post" }
)
watch(containerRef, updateViewBoxSize)

</script>

<template>
  <div ref="containerRef" class="bill-rain-bg-container" style="width:100%;height:100%;position:absolute;inset:0;">
    <svg
      class="bill-rain-svg"
      :viewBox="`0 0 ${viewBoxWidth} ${viewBoxHeight}`"
      preserveAspectRatio="xMidYMid slice"
      style="width:100%;height:100%;display:block;"
    >
      <defs>
        <symbol id="bill-symbol" viewBox="0 0 60 32">
        <rect x="2" y="2" width="56" height="28" rx="3" fill="#f5f3ee" stroke="#8c6e54" stroke-width="2"/>
        <rect x="10" y="8" width="40" height="16" rx="1" fill="#ede9e3" stroke="#8c6e54" stroke-width="1"/>
        <text x="30" y="21" text-anchor="middle" font-size="14" font-family="serif" fill="#8c6e54" font-weight="bold" letter-spacing="2">￥</text>
        </symbol>
      </defs>

      <g :transform="`translate(0, ${scrollOffset})`">
        <use
          v-for="bill in bills"
          :key="bill.id"
          href="#bill-symbol"
          :transform="`translate(${bill.x}, ${bill.y}) scale(${bill.scale}) rotate(${bill.rotation})`"
          :opacity="bill.opacity"
        />
        <use
          v-for="bill in bills"
          :key="`${bill.id}-repeat`"
          href="#bill-symbol"
          :transform="`translate(${bill.x}, ${bill.y - viewBoxHeight}) scale(${bill.scale}) rotate(${bill.rotation})`"
          :opacity="bill.opacity"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.bill-rain-bg-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.bill-rain-svg {
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  z-index: 0;
}
</style>