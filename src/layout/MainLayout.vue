<template>
  <TheNavbar></TheNavbar>
  <TheSidebar></TheSidebar>
  <div class="container with-nav">
    <AppMessage />
    <RouterView />
  </div>
</template>

<script setup>
import AppMessage from '@/components/UI/AppMessage.vue'
import TheNavbar from '../components/TheNavbar.vue'
import TheSidebar from '@/components/TheSidebar.vue'
</script>

<style scoped></style>
