import * as yup from 'yup'
import { computed, watch } from 'vue'
import { useField, useForm } from 'vee-validate'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export function useLoginForm() {
  const store = useStore()
  const router = useRouter()
  const minLengthPassword = 6
  const { handleSubmit, isSubmitting, submitCount } = useForm()

  const {
    value: email,
    errorMessage: emailError,
    handleBlur: emailBlur,
  } = useField(
    'email',
    yup.string().trim().required('Введите email').email('Необходимо ввести корректный email'),
  )
  const {
    value: password,
    errorMessage: passwordError,
    handleBlur: passwordBlur,
  } = useField(
    'password',
    yup
      .string()
      .trim()
      .required('Введите пароль')
      .min(minLengthPassword, `Минимальная длина ${minLengthPassword} символов`),
  )

  // Добавляет блокировку кнопки за множество неверных попыток и разблокирует её через определенное время с помощью watch
  const isTooManyAttempts = computed(() => submitCount.value >= 3)
  watch(isTooManyAttempts, (value) => {
    if (value) {
      setTimeout(() => {
        submitCount.value = 0
      }, 4000)
    }
  })

  const onSubmit = handleSubmit(async (values) => {
    console.log('Form:', values)
    // dispatch для вызова actions из store
    try {
      await store.dispatch('auth/login', values)
      router.push('/')
    } catch (error) {
      console.log(error)
    }
  })

  return {
    email,
    emailError,
    emailBlur,
    password,
    passwordError,
    passwordBlur,
    onSubmit,
    isSubmitting,
    isTooManyAttempts,
  }
}
