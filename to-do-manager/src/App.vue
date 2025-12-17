<script setup lang="ts">
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import TaskList from './components/TaskList.vue'
</script>

<template>
    <div class="app-container app">
    <Header />
    <main>
      <TaskList />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.app {
  min-height:100vh;
  display: flex;
  flex-direction: column;
  margin:0;
}
</style>
