<template>
  <span :class="['badge', className]">{{ text }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
    validator(value) {
      return ['active', 'cancelled', 'done', 'pending'].includes(value)
    },
  },
})

const classesMap = {
  active: 'primary',
  cancelled: 'danger',
  done: 'primary',
  pending: 'warning',
}

const textMap = {
  active: 'Активен',
  cancelled: 'Отменен',
  done: 'Завершен',
  pending: 'Выполняется',
}

const className = computed(() => {
  return classesMap[props.type]
})
const text = computed(() => {
  return textMap[props.type]
})
</script>
