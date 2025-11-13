<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"

const ELECTRICITY_ID = "electricity"
const POWER_PER_CREDIT = 30

type Beam = {
	id: number
	anchorX: number
	width: number
	phase: number
	speed: number
	amplitude: number
	twinklePhase: number
	twinkleSpeed: number
}

const containerRef = ref<HTMLElement | null>(null)
const viewBoxWidth = ref(0)
const viewBoxHeight = ref(0)

const companyStore = useCompanyStore()
const { totalProductions } = storeToRefs(companyStore)

const electricityAmount = computed(
	() => totalProductions.value[ELECTRICITY_ID]?.amount ?? 0
)

const creditEquivalent = computed(
	() => electricityAmount.value / POWER_PER_CREDIT
)

const lightIntensity = computed(() => {
	const total = creditEquivalent.value
	if (total <= 0) return 0
	const base = Math.log10(total + 1)
	return Math.min(1, base / 12)
})

const fillRatio = computed(() => {
	const intensity = lightIntensity.value
	if (intensity <= 0) return 0
	const minimum = 0.08
	const eased = 1 - Math.pow(1 - intensity, 3)
	return Math.min(0.5, minimum + (1 - minimum) * eased)
})

const fillHeight = computed(() => viewBoxHeight.value * fillRatio.value)

const beamBaseY = computed(() => {
	if (fillHeight.value <= 0) return viewBoxHeight.value

	const margin = viewBoxHeight.value * 0.1
	const baseY = viewBoxHeight.value - fillHeight.value - margin

	const riseAmount = verticalRise.value
	const clamped = Math.max(0, baseY - riseAmount)

	const minY = viewBoxHeight.value * 0.15
	return Math.min(clamped, minY)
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
const overflowGradientId = `flood-overflow-gradient-${uniqueSuffix}`
const glowFilterId = `flood-glow-filter-${uniqueSuffix}`

const glowPulse = computed(() => {
	const intensity = lightIntensity.value
	if (intensity <= 0) return 0
	const speed = 0.6 + intensity * 1.4
	const oscillation = (Math.sin(elapsedTime.value * speed) + 1) / 2
	return 0.65 + oscillation * 0.35
})

const baseGlowOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.2)
	const base = 0.18
	const max = 0.8
	return (base + (max - base) * intensityFactor) *
		(glowPulse.value || 0)
})

const topGlowOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.1)
	const base = 0.06
	const max = 0.6
	return (base + (max - base) * intensityFactor) *
		(glowPulse.value || 0)
})

const haloOpacity = computed(() => {
	const intensityFactor = Math.pow(lightIntensity.value, 1.15)
	const base = 0.08
	const max = 0.7
	return (base + (max - base) * intensityFactor) *
		(glowPulse.value || 0)
})

const haloRx = computed(() => viewBoxWidth.value * 0.65)
const haloRy = computed(() => Math.max(30, viewBoxHeight.value * 0.28))

const overflowRatio = computed(() => Math.pow(lightIntensity.value, 1.25))

const overflowGlowHeight = computed(
	() => viewBoxHeight.value * (0.25 + overflowRatio.value * 0.6)
)

const overflowGlowOffsetY = computed(
	() => -overflowGlowHeight.value * (0.58 + overflowRatio.value * 0.25)
)

const overflowGlowOpacity = computed(() => {
	if (!glowPulse.value) return 0
	const base = 0.2
	const max = 0.7
	return glowPulse.value * (base + (max - base) * overflowRatio.value)
})

const overflowRiseTarget = computed(
	() => viewBoxHeight.value * 0.22 * overflowRatio.value
)

const beamFullHeight = computed(() => {
	if (fillHeight.value <= 0) return 0
	return (
		fillHeight.value +
		viewBoxHeight.value * (0.2 + overflowRatio.value * 0.3)
	)
})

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
		twinklePhase: Math.random() * Math.PI * 2,
		twinkleSpeed: 1.2 + Math.random() * 1.3,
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

	const overflowLift = overflowRatio.value * height * 0.08
	const pulse = glowPulse.value || 0
	const top = Math.max(-overflowLift, height - fillHeight.value - overflowLift * 0.6)
	const amplitude =
		(3 + height * 0.03) *
		(lightIntensity.value * 0.4 + overflowRatio.value * 0.3) *
		(0.55 + pulse * 0.25)
	const frequency = 1.6 + lightIntensity.value * 1.6
	const segments = 18

	let path = `M0 ${height} L0 ${top}`
	for (let i = 0; i <= segments; i++) {
		const ratio = i / segments
		const x = width * ratio
		const wave = Math.sin(wavePhase.value + ratio * Math.PI * 2 * frequency)
		const contour = Math.sin(elapsedTime.value * 0.35 + ratio * 5.1)
		const y = top - wave * amplitude - contour * amplitude * 0.12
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
	return Math.max(-beamFullHeight.value * 0.6, beamBaseY.value - lift)
}

function getBeamOpacity(beam: Beam): number {
	if (fillHeight.value <= 0) return 0
	const intensity = lightIntensity.value
	const base = 0.35 + intensity * 0.6
	const modulation = 0.7 + 0.45 * Math.sin(beam.phase * 2)
	const pulse = glowPulse.value || 0
	if (pulse <= 0) return 0
	const overflowBoost = 0.6 + overflowRatio.value * 0.6
	const flicker =
		0.55 +
		0.45 *
			Math.sin(
				elapsedTime.value * (beam.twinkleSpeed + intensity * 0.7) +
					beam.twinklePhase
			)
	const waveNoise = 0.9 + 0.1 * Math.sin(wavePhase.value * 1.35 + beam.anchorX * 0.05)
	return Math.min(
		1,
		base * modulation * pulse * overflowBoost * flicker * waveNoise
	)
}

function animate(now: number) {
	if (lastTimestamp.value == null) {
		lastTimestamp.value = now
	}
	const delta = (now - lastTimestamp.value) / 1000
	lastTimestamp.value = now

	elapsedTime.value += delta

	const intensity = lightIntensity.value
	const waveSpeed = 0.5 + intensity * 1.4
	wavePhase.value = (wavePhase.value + delta * waveSpeed) % (Math.PI * 2)

	horizontalSwing.value = (8 + viewBoxWidth.value * 0.035) * (0.35 + intensity)
	verticalLift.value = (6 + viewBoxHeight.value * 0.025) * (0.35 + intensity)

	// 光が上昇する速度（秒単位）
	const riseApproach = Math.min(1, delta * (0.45 + intensity))
	verticalRise.value +=
		(overflowRiseTarget.value - verticalRise.value) * riseApproach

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
					<stop
						offset="0%"
						stop-color="#37d6ff"
						:stop-opacity="baseGlowOpacity"
					/>
					<stop
						offset="28%"
						stop-color="#76e7ff"
						:stop-opacity="baseGlowOpacity * (0.85 + glowPulse * 0.1)"
					/>
					<stop
						offset="55%"
						stop-color="#8ff0ff"
						:stop-opacity="baseGlowOpacity"
					/>
					<stop
						offset="100%"
						stop-color="#f0fdff"
						:stop-opacity="topGlowOpacity"
					/>
				</linearGradient>
				<linearGradient :id="beamGradientId" x1="0" y1="1" x2="0" y2="0">
					<stop offset="0%" stop-color="#b6f5ff" stop-opacity="0" />
					<stop offset="25%" stop-color="#e6fbff" stop-opacity="0.65" />
					<stop offset="55%" stop-color="#ffffff" stop-opacity="0.95" />
					<stop offset="100%" stop-color="#f2ffff" stop-opacity="0" />
				</linearGradient>
				<linearGradient :id="overflowGradientId" x1="0" y1="1" x2="0" y2="0">
					<stop offset="0%" stop-color="#1fa8ff" stop-opacity="0" />
					<stop offset="35%" stop-color="#60d7ff" :stop-opacity="0.35 * glowPulse" />
					<stop offset="100%" stop-color="#f5feff" :stop-opacity="0.1 * glowPulse" />
				</linearGradient>
				<radialGradient :id="haloGradientId" cx="0.5" cy="1" r="1">
					<stop offset="0%" stop-color="#ffffff" :stop-opacity="haloOpacity" />
					<stop offset="60%" stop-color="#8fe8ff" stop-opacity="0.25" />
					<stop offset="100%" stop-color="#00b7ff" stop-opacity="0" />
				</radialGradient>
				<filter :id="glowFilterId" x="-30%" y="-120%" width="160%" height="220%">
					<feGaussianBlur in="SourceGraphic" stdDeviation="30" result="blur" />
					<feComponentTransfer>
						<feFuncA type="linear" slope="1.15" intercept="0" />
					</feComponentTransfer>
					<feBlend in="blur" in2="SourceGraphic" mode="lighter" />
				</filter>
				<mask :id="maskId">
					<!-- マスク内を白から黒にして、波部分のみを透過させる -->
					<rect :width="viewBoxWidth" :height="viewBoxHeight" fill="white" />
					<path v-if="hasLight" :d="wavePath" fill="black" />
				</mask>
			</defs>

			<g v-if="viewBoxWidth && viewBoxHeight" class="light-layer">
				<!-- ビームを最前面にするため、下からの光（ウェーブ・グロー）を先に描画し、その上にビームを配置 -->
				<g
					v-if="hasLight"
					:filter="`url(#${glowFilterId})`"
					:opacity="overflowGlowOpacity"
				>
					<rect
						:x="-viewBoxWidth * 0.1"
						:y="overflowGlowOffsetY"
						:width="viewBoxWidth * 1.2"
						:height="overflowGlowHeight"
						:fill="`url(#${overflowGradientId})`"
					/>
				</g>
		
				<!-- 下からせり上がる光のウェーブ -->
				<path v-if="hasLight" :d="wavePath" :fill="`url(#${fillGradientId})`" />
		
				<!-- ハロー（地面付近の広がる光） -->
				<ellipse
					v-if="hasLight"
					:cx="viewBoxWidth / 2"
					:cy="viewBoxHeight"
					:rx="haloRx"
					:ry="haloRy"
					:fill="`url(#${haloGradientId})`"
				/>
		
				<!-- 最前面のビーム -->
				<g v-if="hasLight" :mask="`url(#${maskId})`" opacity="1">
					<rect
						v-for="beam in beams"
						:key="beam.id"
						:x="getBeamX(beam)"
						:y="getBeamY(beam)"
						:width="beam.width"
						:height="beamFullHeight"
						:fill="`url(#${beamGradientId})`"
						style="mix-blend-mode:screen"
						:opacity="getBeamOpacity(beam)"
					/>
				</g>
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
