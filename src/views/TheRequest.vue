<template>
  <AppLoader v-if="loading"></AppLoader>
  <AppPage v-else-if="request" back title="Заявка">
    <p><strong>Имя владельца:</strong> {{ request.fio }}</p>
    <p><strong>Телефон:</strong> {{ request.phone }}</p>
    <p><strong>Сумма:</strong> {{ currency(request.amount) }}</p>
    <p><strong>Статус:</strong> <AppStatus :type="request.status" /></p>

    <div class="form-control">
      <label for="status">Суммы</label>
      <select id="status" v-model="status">
        <option value="done">Завершен</option>
        <option value="cancelled">Отменен</option>
        <option value="active">Активен</option>
        <option value="pending">Выполняется</option>
      </select>
    </div>

    <button class="btn danger" @click="remove">Удалить</button>
    <button v-if="hasChanges" class="btn" @click="update">Обновить</button>
  </AppPage>
  <h3 v-else class="card text-center">Заявки {{ id }} нет</h3>
</template>

<script setup>
import { currency } from '@/utils/currency-formatter'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import AppLoader from '@/components/UI/AppLoader.vue'
import AppPage from '@/components/UI/AppPage.vue'
import AppStatus from '@/components/UI/AppStatus.vue'

const route = useRoute()
const router = useRouter()
const store = useStore()
const request = ref({})
const loading = ref(true)
const id = route.params.id
const status = ref()

const hasChanges = computed(() => request.value.status !== status.value)

const remove = async () => {
  await store.dispatch('request/remove', id)
  router.push('/')
}

const update = async () => {
  const data = { ...request.value, status: status.value, id: id }
  await store.dispatch('request/update', data)
  request.value.status = status.value
}

onMounted(async () => {
  loading.value = true
  request.value = await store.dispatch('request/loadById', id)
  status.value = request.value?.status
  loading.value = false
})
</script>
