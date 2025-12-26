import { useGameStore } from '@/stores/game'
import { useCompanyStore } from '@/stores/company'

const STORAGE_KEY = 'grid_x_greed_data'

export function useDataManager() {
    const gameStore = useGameStore()
    const companyStore = useCompanyStore()

    function saveData() {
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

    function loadData() {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return false
        
        try {
            const data = JSON.parse(raw)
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
            return true
        } catch (error) {
            console.error('Failed to load saved data:', error)
            return false
        }
    }

    function deleteData() {
        localStorage.removeItem(STORAGE_KEY)
    }

    function hasSavedData(): boolean {
        return localStorage.getItem(STORAGE_KEY) !== null
    }

    return {
        saveData,
        loadData,
        deleteData,
        hasSavedData
    }
}