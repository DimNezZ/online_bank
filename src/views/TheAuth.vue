<template>
  <form class="card" @submit.prevent="onSubmit">
    <h1>Войти в систему</h1>
    <div :class="['form-control', { invalid: emailError }]">
      <label for="email">Email</label>
      <input type="email" id="email" v-model="email" @blur="emailBlur" />
      <small v-if="emailError">{{ emailError }}</small>
    </div>

    <div :class="['form-control', { invalid: passwordError }]">
      <label for="password">Пароль</label>
      <input
        type="password"
        id="password"
        autocomplete="on"
        v-model="password"
        @blur="passwordBlur"
      />
      <small v-if="passwordError">{{ passwordError }}</small>
    </div>

    <button class="btn primary" type="submit" :disabled="isSubmitting || isTooManyAttempts">
      Войти
    </button>
    <div v-if="isTooManyAttempts" class="text-danger">
      Слишком частные попытки, попробуйте позже
    </div>
  </form>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import { customError } from '@/utils/error'
import { useLoginForm } from '@/use/login-form'

const route = useRoute()
const store = useStore()

if (route.query.message) {
  store.dispatch('setMessage', {
    value: customError(route.query.message),
    type: 'warning',
  })
}

const {
  email,
  emailError,
  emailBlur,
  password,
  passwordError,
  passwordBlur,
  onSubmit,
  isSubmitting,
  isTooManyAttempts,
} = useLoginForm()
</script>
