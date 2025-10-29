<template>
  <div class="navbar">
    <h3>Online Bank</h3>
    <ul class="navbar-menu">
      <li>
        <RouterLink to="/">Заявки</RouterLink>
      </li>
      <li>
        <RouterLink to="/help">Помощь</RouterLink>
      </li>
      <li>
        <a href="#" @click.prevent="open">Сообщения</a>
      </li>
      <li>
        <a href="#" @click.prevent="logout">Выход</a>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const store = useStore()

function logout() {
  store.commit('auth/logout')
  router.push('/auth')
}

function open() {
  store.commit('openSidebar')
}
</script>

<style scoped></style>
