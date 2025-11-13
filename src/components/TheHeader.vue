<script setup lang="ts">
import { ref } from 'vue'
import { saveData, loadData, deleteData } from '@/composable/dataManager'
import { useCompanyStore } from '@/stores/company'
import { postX } from '@/composable/postX'

const company = useCompanyStore()
const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header>
    <h1>Grid x Greed</h1>
    <button class="hamburger" @click="toggleMenu" aria-label="メニュー" :aria-expanded="isMenuOpen">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" :class="{ open: isMenuOpen }">
        <path class="line line1" d="M3 6h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path class="line line2" d="M3 12h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path class="line line3" d="M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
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
/* Header Container */
header {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: var(--header-background-color);
  color: var(--header-text-color);
  border-bottom: 3px solid var(--header-border-color);
}

/* Site Title */
h1 {
  font-size: 2rem;
  font-weight: bold;
}

/* Hamburger Menu Button */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: var(--hamburger-background-color);
  color: var(--hamburger-color);
  border: 2px solid var(--hamburger-border-color);
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
  z-index: 102;
}

.hamburger:hover {
  background-color: var(--hamburger-hover-background);
  color: var(--hamburger-hover-color);
  border-color: var(--hamburger-hover-border);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.hamburger:active {
  transform: translateY(0);
}

/* Navigation Container */
nav {
  display: flex;
  gap: 1rem;
  z-index: 101;
}

/* Navigation Buttons */
button {
  padding: 0.5rem 1rem;
  background-color: var(--nav-button-background);
  color: var(--nav-button-color);
  border: 2px solid var(--nav-button-border);
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
}

button:hover {
  background-color: var(--nav-button-hover-background);
  color: var(--nav-button-hover-color);
  border-color: var(--nav-button-hover-border);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

button:active {
  transform: translateY(0);
}

/* Hamburger Icon Animation */
.line {
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform-origin: center;
}

.open .line1 {
  transform: rotate(45deg) translate(0px, 6px);
}

.open .line2 {
  opacity: 0;
}

.open .line3 {
  transform: rotate(-45deg) translate(0px, -6px);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  /* Show hamburger menu */
  .hamburger {
    display: flex;
  }

  /* Mobile navigation dropdown */
  nav {
    position: absolute;
    top: 100%;
    right: 0;
    flex-direction: column;
    width: 180px;
    padding: 1rem 0.5rem;
    gap: 0.5rem;
    background: var(--header-background-color);
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    opacity: 0;
    transform: translateY(-20px);
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
    z-index: 101;
  }

  nav.open {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  
  /* Overlay background when menu is open */
  .menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--overlay-background);
    z-index: 100;
  }
}
</style>
