import { useGameStore } from "@/stores/game"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"
import { ref } from "vue"

export function useGameTick() {
    const gameStore = useGameStore()
    const companyStore = useCompanyStore()
    const { resources, totalProductions, totalConsumptions } = storeToRefs(companyStore)
    
    const isRunning = ref(false)

    function processTick() {
        Object.values(resources.value).forEach((resource) => {
            const production = totalProductions.value[resource.type.id]?.amount ?? 0
            const consumption = totalConsumptions.value[resource.type.id]?.amount ?? 0
            const netChange = production - consumption
            companyStore.addResource({ type: resource.type, amount: netChange })
        })

        const isDepleted = Object.values(resources.value).some(resource => resource.amount < 0)
        if (isDepleted) {
            gameStore.gameOver()
            isRunning.value = false
        }
    }

    function startTick() {
        if (isRunning.value) return
        
        isRunning.value = true
        gameStore.gameStart(processTick)
    }

    function stopTick() {
        if (!isRunning.value) return
        
        isRunning.value = false
        gameStore.gameOver()
    }

    return {
        isRunning,
        startTick,
        stopTick,
        processTick
    }
}