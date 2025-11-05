<script setup lang="ts">
import { ref } from 'vue'
import { saveData, loadData, deleteData } from '@/util/dataManager'
import { useCompanyStore } from '@/stores/company'

const company = useCompanyStore()
const isMenuOpen = ref(false)

function postX() {
  const electricity = company.totalProductions['electricity']!
  const text = encodeURIComponent(
    `現在の総発電容量: ${electricity.amount}${electricity.type.unit}\n#Grid_x_Greed`
  )
  const url = encodeURIComponent(window.location.href)
  const hashtags = encodeURIComponent('Grid_x_Greed')
  const xIntentUrl =
    `https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`
  window.open(xIntentUrl, "_blank", "width=600,height=400")
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header>
    <h1>Grid x Greed</h1>
    <button class="hamburger" @click="toggleMenu" aria-label="メニュー" :aria-expanded="isMenuOpen">
      三
    </button><!-- TODO: メニューアイコンをSVGに差し替える -->
    <nav :class="{ open: isMenuOpen }">
      <button @click="postX">Xに投稿</button>
      <button @click="saveData">セーブ</button>
      <button @click="loadData">ロード</button>
      <button @click="deleteData">削除</button>
    </nav>
    <div v-if="isMenuOpen" class="menu-overlay" @click="toggleMenu"></div>
  </header>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1a1a1a;
  color: white;
  border-bottom: 3px solid #444;
  position: relative;
}

h1 {
  font-size: 2rem;
  font-weight: bold;
}

.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: #2d4458;
  color: #5dade2;
  border: 2px solid #5dade2;
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
  z-index: 102;
}

.hamburger:hover {
  background-color: #5dade2;
  color: #2d4458;
  border-color: #5dade2;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.hamburger:active {
  transform: translateY(0);
}

nav {
  display: flex;
  gap: 1rem;
  z-index: 101;
}

button {
  padding: 0.5rem 1rem;
  background-color: #2d4458;
  color: #5dade2;
  border: 2px solid #5dade2;
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
}

button:hover {
  background-color: #5dade2;
  color: #2d4458;
  border-color: #5dade2;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

button:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }

  nav {
    position: absolute;
    top: 100%;
    right: 0;
    flex-direction: column;
    background: #1a1a1a;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.18);
    width: 180px;
    padding: 1rem 0.5rem;
    gap: 0.5rem;
    transform: translateY(-20px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
    z-index: 101;
  }

  nav.open {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  
  .menu-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.2);
    z-index: 100;
  }
}
</style>
