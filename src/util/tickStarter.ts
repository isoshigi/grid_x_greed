import { useGameStore } from "@/stores/game"
import { useCompanyStore } from "@/stores/company"
import { storeToRefs } from "pinia"

export function startTick() {
    const { gameStart } = useGameStore()
    gameStart(tick)
}

function tick() {
    const companyStore = useCompanyStore()
    const gameStore = useGameStore()
    const { resources, totalProductions, totalConsumptions } = storeToRefs(companyStore)

    Object.values(resources.value).forEach((resource) => {
        const production = totalProductions.value[resource.type.id]?.amount ?? 0
        const consumption = totalConsumptions.value[resource.type.id]?.amount ?? 0
        const netChange = production - consumption
        companyStore.addResource({ type: resource.type, amount: netChange })
    })

    const isDepleted = Object.values(resources.value).some(resource => resource.amount < 0)
    if (isDepleted) {
        gameStore.gameOver()
    }
}

// TODO: tickStarterがtick処理を持つのは微妙なので、別ファイルに切り出す
