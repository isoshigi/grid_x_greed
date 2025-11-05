<script setup lang="ts">
import { saveData, loadData, deleteData } from '@/util/dataManager'
</script>

<template>
  <header>
    <h1>Grid x Greed</h1>
    <nav>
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

@media (prefers-color-scheme: dark) {
  header {
    background-color: #1a1a1a;
    border-bottom: 3px solid #444;
  }

  button {
    background-color: #2874a6;
    border-color: #1f618d;
  }

  button:hover {
    background-color: #1f618d;
  }
}
</style>
