import { useGameStore } from "@/stores/game"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"

export function startTick() {
    const { gameStart } = useGameStore()
    gameStart(tick)
}

function tick() {
    const companyStore = useCompanyStore()
    const { resources, totalProductions, totalConsumptions } = storeToRefs(companyStore)

    Object.values(resources.value).forEach((resource) => {
        const production = totalProductions.value[resource.type.id]?.amount ?? 0
        const consumption = totalConsumptions.value[resource.type.id]?.amount ?? 0
        const netChange = production - consumption
        companyStore.addResource({ type: resource.type, amount: netChange })
    })
}