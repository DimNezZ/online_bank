<template>
  <div v-if="sidebar" class="sidebar">
    <span class="sidebar-close" @click="close">&times;</span>
    <div class="sidebar-content">
      <p>
        Добро пожаловать в систему по учету заявок в нашем банке. Здесь вы найдете исчерпывающую
        информацию про систему и заявки
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const sidebar = computed(() => {
  return store.state.sidebar
})

const close = () => {
  store.commit('closeSidebar')
}
</script>
