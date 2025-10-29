import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

export function useRequestForm(func) {
  const { isSubmitting, handleSubmit } = useForm({ initialValues: { amount: 0, status: 'active' } })

  const {
    value: fio,
    errorMessage: fioError,
    handleBlur: fioBlur,
  } = useField('fio', yup.string().trim().required('Введите ФИО клиента'))
  const {
    value: phone,
    errorMessage: phoneError,
    handleBlur: phoneBlur,
  } = useField('phone', yup.string().trim().required('Введите телефон'))
  const { value: amount, errorMessage: amountError, handleBlur: amountBlur } = useField('amount')
  const { value: status } = useField('status')

  const onSubmit = handleSubmit(func)

  return {
    fio,
    fioError,
    fioBlur,
    phone,
    phoneError,
    phoneBlur,
    amount,
    amountError,
    amountBlur,
    status,
    isSubmitting,
    onSubmit,
  }
}
