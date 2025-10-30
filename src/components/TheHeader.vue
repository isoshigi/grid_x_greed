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

<style scoped></style>
