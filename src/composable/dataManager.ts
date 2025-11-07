import { useGameStore } from '@/stores/game'
import { useCompanyStore } from '@/stores/company'

const STORAGE_KEY = 'grid_x_greed_data'

export function saveData() {
    const gameStore = useGameStore()
    const companyStore = useCompanyStore()
    const data = {
        game: {
            isGameOver: gameStore.isGameOver,
            intervalNum: gameStore.intervalNum,
        },
        company: {
            resources: companyStore.resources,
            facilities: companyStore.facilities,
            priceInflationRate: companyStore.priceInflationRate,
        }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function loadData() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const data = JSON.parse(raw)
    const gameStore = useGameStore()
    const companyStore = useCompanyStore()
    if (data.company) {
        companyStore.initCompanyStore(
            data.company.resources,
            data.company.facilities,
            data.company.priceInflationRate ?? 1
        )
    }
    if (data.game) {
        gameStore.initGameStore(
            data.game.isGameOver,
            data.game.intervalNum
        )
    }
}

export function deleteData() {
    localStorage.removeItem(STORAGE_KEY)
    const gameStore = useGameStore()
    const companyStore = useCompanyStore()
}