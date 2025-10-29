<template>
  <div class="filter">
    <div class="form-control">
      <input type="text" placeholder="Начните писать имя" v-model="name" />
    </div>
    <div class="form-control">
      <select v-model="status">
        <option disabled selected>Выберите статус</option>
        <option value="done">Завершен</option>
        <option value="cancelled">Отменен</option>
        <option value="active">Активен</option>
        <option value="pending">Выполняется</option>
      </select>
    </div>
    <button v-if="isActive" class="btn warning" @click="reset">Очистить</button>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const emit = defineEmits(['update:modelValue'])
defineProps({
  modelValue: Object,
})

const name = ref()
const status = ref()

watch([name, status], (values) => {
  emit('update:modelValue', { name: values[0], status: values[1] })
})

const isActive = computed(() => {
  return name.value || status.value
})

const reset = () => {
  return ((name.value = ''), (status.value = null))
}
</script>
