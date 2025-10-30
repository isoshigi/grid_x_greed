import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
    const isGameOver = ref(false)
    const intervalNum = ref(0)

    function initGameStore(newIsGameOver: boolean, newIntervalNum: number) {
        isGameOver.value = newIsGameOver
        intervalNum.value = newIntervalNum
    }

    function gameStart(gameLogic: () => void) {
        isGameOver.value = false
        intervalNum.value = setInterval(() => {
            gameLogic()
        }, 1000)
    }

    function gameOver() {
        isGameOver.value = true
        clearInterval(intervalNum.value)
    }

    return {
        isGameOver,
        intervalNum,
        initGameStore,
        gameStart,
        gameOver
    }
})