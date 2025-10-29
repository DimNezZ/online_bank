<template>
  <div class="modal-backdrop" @click="$emit('close')"></div>
  <div class="modal">
    <h3 v-if="title">{{ title }}</h3>
    <slot></slot>
  </div>
</template>

<script setup>
defineEmits(['close'])
defineProps({
  title: {
    type: String,
  },
})
</script>
