<template>
  <div v-if="back" class="breadcrumbs">
    <router-link to="/" class="text-white">Вернуться на главную</router-link>
  </div>
  <div class="card">
    <h1 class="card-title">
      {{ title }}
      <slot name="header"></slot>
    </h1>
    <slot></slot>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  back: {
    type: Boolean,
    default: false,
  },
})

document.title = `${props.title} | Онлайн Банк`
</script>
