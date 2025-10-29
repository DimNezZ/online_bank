<template>
  <div v-if="message" :class="['alert', message.type]">
    <p v-if="title" class="alert-title">{{ title }}</p>
    <p>{{ message.value }}</p>
    <span class="alert-close" @click="close">&times;</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const titleMap = {
  primary: 'Успешно',
  danger: 'Ошибка',
  warning: 'Внимание',
}

// computed должно что-то возвращать либо так если есть тело
const message = computed(() => {
  return store.state.message
})
const title = computed(() => {
  return message.value ? titleMap[message.value.type] : null
})

const close = () => {
  store.commit('clearMessage')
}
// либо так если без тела функции
// const message = computed(() => store.state.message)
</script>
