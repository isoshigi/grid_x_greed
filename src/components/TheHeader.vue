<script setup lang="ts">
import { saveData, loadData, deleteData } from '@/util/dataManager'
import { useCompanyStore } from '@/stores/company'

const company = useCompanyStore()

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
</script>

<template>
  <header>
    <h1>Grid x Greed</h1>
    <nav>
      <button @click="postX">Xに投稿</button>
      <button @click="saveData">セーブ</button>
      <button @click="loadData">ロード</button>
      <button @click="deleteData">削除</button>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: white;
  border-bottom: 3px solid #34495e;
}

h1 {
  font-size: 2rem;
  font-weight: bold;
}

nav {
  display: flex;
  gap: 1rem;
}

button {
  padding: 0.5rem 1rem;
  background-color: #3498db;
  color: white;
  border: 2px solid #2980b9;
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
}

button:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

button:active {
  transform: translateY(0);
}
</style>
