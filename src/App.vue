<template>
  <component :is="layoutComponent" v-if="layoutComponent" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from './layout/MainLayout.vue'
import AuthLayout from './layout/AuthLayout.vue'

const route = useRoute()
const layouts = {
  main: MainLayout,
  auth: AuthLayout,
}
const layoutComponent = computed(() => layouts[route.meta.layout])
</script>
