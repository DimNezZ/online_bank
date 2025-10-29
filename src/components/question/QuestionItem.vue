<template>
  <div class="question" @click="isOpen = !isOpen">
    <div class="question-title">{{ question.title }}</div>
    <div v-if="isOpen" class="question-body">{{ question.text }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  question: Object,
})

const isOpen = ref(false)
</script>
