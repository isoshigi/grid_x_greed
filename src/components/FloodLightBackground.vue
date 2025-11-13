<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"

const ELECTRICITY_ID = "electricity"

type Beam = {
	id: number
	anchorX: number
	width: number
	phase: number
	speed: number
	amplitude: number
}

const containerRef = ref<HTMLElement | null>(null)
const viewBoxWidth = ref(0)
const viewBoxHeight = ref(0)

const companyStore = useCompanyStore()
const { totalProductions } = storeToRefs(companyStore)

const electricityAmount = computed(
	() => totalProductions.value[ELECTRICITY_ID]?.amount ?? 0
)

const lightIntensity = computed(() => {
	const total = electricityAmount.value
	if (total <= 0) return 0
	const base = Math.log10(total + 1)
	return Math.min(1, base / 12)
})

const fillRatio = computed(() => {
	const intensity = lightIntensity.value
	if (intensity <= 0) return 0
	const minimum = 0.08
	const eased = 1 - Math.pow(1 - intensity, 2)
	return Math.min(1, minimum + (1 - minimum) * eased)
})

const fillHeight = computed(() => viewBoxHeight.value * fillRatio.value)

const beamBaseY = computed(() => {
	if (fillHeight.value <= 0) return viewBoxHeight.value
	const margin = viewBoxHeight.value * 0.1
	const baseY = viewBoxHeight.value - fillHeight.value - margin
	// 時間経過で光が上昇
	const riseAmount = verticalRise.value
	return Math.max(0, baseY - riseAmount)
})

const beamFullHeight = computed(() => {
	if (fillHeight.value <= 0) return 0
	return fillHeight.value + viewBoxHeight.value * 0.15
})

const beams = ref<Beam[]>([])
const animationFrameId = ref<number | null>(null)
const lastTimestamp = ref<number | null>(null)
const wavePhase = ref(0)
const horizontalSwing = ref(0)
const verticalLift = ref(0)
const elapsedTime = ref(0)
const verticalRise = ref(0)

const uniqueSuffix = Math.random().toString(36).slice(2, 9)
const fillGradientId = `flood-fill-gradient-${uniqueSuffix}`
const beamGradientId = `flood-beam-gradient-${uniqueSuffix}`
const maskId = `flood-mask-${uniqueSuffix}`
const haloGradientId = `flood-halo-gradient-${uniqueSuffix}`

const baseGlowOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.2)
	const timeFactor = Math.max(0, 1 - elapsedTime.value / 8)
	const base = 0.18
	const max = 0.8
	return (base + (max - base) * intensityFactor) * timeFactor
})

const topGlowOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.1)
	const timeFactor = Math.max(0, 1 - elapsedTime.value / 8)
	const base = 0.06
	const max = 0.6
	return (base + (max - base) * intensityFactor) * timeFactor
})

const haloOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.15)
	const timeFactor = Math.max(0, 1 - elapsedTime.value / 8)
	const base = 0.08
	const max = 0.7
	return (base + (max - base) * intensityFactor) * timeFactor
})

const haloRx = computed(() => viewBoxWidth.value * 0.65)
const haloRy = computed(() => Math.max(30, viewBoxHeight.value * 0.28))

const beamTargetCount = computed(() => {
	if (lightIntensity.value <= 0) return 0
	const min = 6
	const max = 24
	return Math.round(min + (max - min) * lightIntensity.value)
})

const hasLight = computed(
	() => fillHeight.value > 0 && viewBoxWidth.value > 0 && viewBoxHeight.value > 0
)

function updateViewBoxSize() {
	if (containerRef.value) {
		viewBoxWidth.value = containerRef.value.offsetWidth
		viewBoxHeight.value = containerRef.value.offsetHeight
	}
}

function createBeam(id: number): Beam {
	const width = viewBoxWidth.value * (0.04 + Math.random() * 0.08)
	const clampedWidth = Math.max(1, width)
	const maxX = Math.max(0, viewBoxWidth.value - clampedWidth)
	return {
		id,
		anchorX: Math.random() * (maxX || 1),
		width: clampedWidth,
		phase: Math.random() * Math.PI * 2,
		speed: 0.4 + Math.random() * 0.9,
		amplitude: 0.6 + Math.random() * 0.7,
	}
}

function reseedBeams() {
	const count = beamTargetCount.value
	const next: Beam[] = []
	for (let i = 0; i < count; i++) {
		next.push(createBeam(i))
	}
	beams.value = next
}

watch(beamTargetCount, (target) => {
	const current = beams.value.slice(0, target)
	while (current.length < target) {
		current.push(createBeam(current.length))
	}
	beams.value = current
})

watch(viewBoxWidth, () => {
	if (viewBoxWidth.value && viewBoxHeight.value) {
		reseedBeams()
	}
})

watch(containerRef, updateViewBoxSize)

const wavePath = computed(() => {
	const width = viewBoxWidth.value
	const height = viewBoxHeight.value
	if (!width || !height || fillHeight.value <= 0) return ""

	const top = Math.max(0, height - fillHeight.value)
	const amplitude = (6 + height * 0.06) * lightIntensity.value
	const frequency = 1.5 + lightIntensity.value * 2.5
	const segments = 14

	let path = `M0 ${height} L0 ${top}`
	for (let i = 0; i <= segments; i++) {
		const ratio = i / segments
		const x = width * ratio
		const wave = Math.sin(wavePhase.value + ratio * Math.PI * 2 * frequency)
		const y = top - wave * amplitude
		path += ` L${x} ${y}`
	}
	path += ` L${width} ${height} Z`
	return path
})

function getBeamX(beam: Beam): number {
	const sway = Math.sin(beam.phase) * horizontalSwing.value * beam.amplitude
	const center = beam.anchorX + beam.width / 2
	const x = center + sway - beam.width / 2
	return Math.max(-beam.width, Math.min(viewBoxWidth.value, x))
}

function getBeamY(beam: Beam): number {
	const lift = Math.cos(beam.phase * 1.5) * verticalLift.value * beam.amplitude
	return Math.max(-beamFullHeight.value, beamBaseY.value - lift)
}

function getBeamOpacity(beam: Beam): number {
	if (fillHeight.value <= 0) return 0
	const base = 0.25 + lightIntensity.value * 0.5
	const modulation = 0.6 + 0.4 * Math.sin(beam.phase * 2)
	const timeFactor = Math.max(0, 1 - elapsedTime.value / 8)
	return Math.min(1, base * modulation * timeFactor)
}

function animate(now: number) {
	if (lastTimestamp.value == null) {
		lastTimestamp.value = now
	}
	const delta = (now - lastTimestamp.value) / 1000
	lastTimestamp.value = now

	elapsedTime.value += delta

	const intensity = lightIntensity.value
	const waveSpeed = 0.8 + intensity * 2.2
	wavePhase.value = (wavePhase.value + delta * waveSpeed) % (Math.PI * 2)

	horizontalSwing.value = (10 + viewBoxWidth.value * 0.04) * (0.5 + intensity)
	verticalLift.value = (8 + viewBoxHeight.value * 0.03) * (0.5 + intensity)

	// 光が上昇する速度（秒単位）
	const riseSpeed = viewBoxHeight.value * 0.15
	verticalRise.value = Math.min(riseSpeed, delta * riseSpeed * 0.5 + verticalRise.value * 0.95)

	for (const beam of beams.value) {
		const increment = delta * (beam.speed + intensity * 1.6)
		beam.phase = (beam.phase + increment) % (Math.PI * 2)
		const maxX = Math.max(0, viewBoxWidth.value - beam.width)
		beam.anchorX = Math.min(Math.max(beam.anchorX, 0), maxX)
	}

	animationFrameId.value = requestAnimationFrame(animate)
}

onMounted(() => {
	updateViewBoxSize()
	window.addEventListener("resize", updateViewBoxSize)
	reseedBeams()
	animationFrameId.value = requestAnimationFrame(animate)
})

onUnmounted(() => {
	window.removeEventListener("resize", updateViewBoxSize)
	if (animationFrameId.value != null) {
		cancelAnimationFrame(animationFrameId.value)
	}
})
</script>

<template>
	<div ref="containerRef" class="floodlight-bg-container">
		<svg
			class="floodlight-svg"
			:viewBox="`0 0 ${viewBoxWidth} ${viewBoxHeight}`"
			preserveAspectRatio="xMidYMid slice"
		>
			<defs>
				<linearGradient :id="fillGradientId" x1="0" y1="1" x2="0" y2="0">
					<stop offset="0%" stop-color="#37d6ff" :stop-opacity="baseGlowOpacity" />
					<stop offset="45%" stop-color="#8ff0ff" :stop-opacity="baseGlowOpacity" />
					<stop offset="100%" stop-color="#f0fdff" :stop-opacity="topGlowOpacity" />
				</linearGradient>
				<linearGradient :id="beamGradientId" x1="0" y1="1" x2="0" y2="0">
					<stop offset="0%" stop-color="#b6f5ff" stop-opacity="0" />
					<stop offset="25%" stop-color="#e6fbff" stop-opacity="0.65" />
					<stop offset="55%" stop-color="#ffffff" stop-opacity="0.95" />
					<stop offset="100%" stop-color="#f2ffff" stop-opacity="0" />
				</linearGradient>
				<radialGradient :id="haloGradientId" cx="0.5" cy="1" r="1">
					<stop offset="0%" stop-color="#ffffff" :stop-opacity="haloOpacity" />
					<stop offset="60%" stop-color="#8fe8ff" stop-opacity="0.25" />
					<stop offset="100%" stop-color="#00b7ff" stop-opacity="0" />
				</radialGradient>
				<mask :id="maskId">
					<rect :width="viewBoxWidth" :height="viewBoxHeight" fill="black" />
					<path v-if="hasLight" :d="wavePath" fill="white" />
				</mask>
			</defs>

			<g v-if="viewBoxWidth && viewBoxHeight" class="light-layer">
				<path v-if="hasLight" :d="wavePath" :fill="`url(#${fillGradientId})`" />

				<g v-if="hasLight" :mask="`url(#${maskId})`">
					<rect
						v-for="beam in beams"
						:key="beam.id"
						:x="getBeamX(beam)"
						:y="getBeamY(beam)"
						:width="beam.width"
						:height="beamFullHeight"
						:fill="`url(#${beamGradientId})`"
						:opacity="getBeamOpacity(beam)"
					/>
				</g>

				<ellipse
					v-if="hasLight"
					:cx="viewBoxWidth / 2"
					:cy="viewBoxHeight"
					:rx="haloRx"
					:ry="haloRy"
					:fill="`url(#${haloGradientId})`"
				/>
			</g>
		</svg>
	</div>
</template>

<style scoped>
.floodlight-bg-container {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
	overflow: hidden;
	z-index: 0;
}

.floodlight-svg {
	width: 100%;
	height: 100%;
	display: block;
	pointer-events: none;
}

.light-layer {
	mix-blend-mode: screen;
}
</style>
