<template>
  <AppLoader v-if="loading" />
  <AppPage v-else title="Список заявок">
    <template #header><button class="btn primary" @click="modal = true">Создать</button></template>
    <RequestFilter v-model="filter"></RequestFilter>
    <RequestTable :requests="requests"></RequestTable>

    <Teleport to="body">
      <AppModal v-if="modal" title="Создать заявку" @close="modal = false">
        <RequestModal @created="modal = false" />
      </AppModal>
    </Teleport>
  </AppPage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import RequestTable from '@/components/request/RequestTable.vue'
import AppPage from '@/components/UI/AppPage.vue'
import AppModal from '@/components/UI/AppModal.vue'
import AppLoader from '@/components/UI/AppLoader.vue'
import RequestModal from '@/components/request/RequestModal.vue'
import RequestFilter from '@/components/request/RequestFilter.vue'

const store = useStore()
const modal = ref(false)
const loading = ref(false)
const filter = ref({ name: '', status: '' })
const requests = computed(() =>
  store.getters['request/requests']
    .filter((request) => {
      if (filter.value.name) {
        return request.fio.includes(filter.value.name)
      }
      return request
    })
    .filter((request) => {
      if (filter.value.status) {
        return request.status.trim().toLowerCase() === filter.value.status
      }
      return request
    }),
)

onMounted(async () => {
  loading.value = true
  store.dispatch('request/load')
  loading.value = false
})

// # = v-slot
</script>
