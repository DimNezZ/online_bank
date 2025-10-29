import { customError } from '../../utils/error'
import axios from 'axios'

const tokenKey = 'jwt-token'

export default {
  namespaced: true,
  state() {
    return {
      token: localStorage.getItem(tokenKey),
    }
  },
  // mutations для синхронного кода
  mutations: {
    setToken(state, token) {
      state.token = token
      localStorage.setItem(tokenKey, token)
    },
    logout(state) {
      state.token = null
      localStorage.removeItem(tokenKey)
    },
  },
  // actions для асинхронного кода
  actions: {
    async login({ commit, dispatch }, payload) {
      try {
        const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${import.meta.env.VITE_FB_KEY}`
        // returnSecureToken  параметр для firebase
        const { data } = await axios.post(url, { ...payload, returnSecureToken: true })
        console.log('Data', data.idToken)
        // commit для инициализации имутации
        commit('setToken', data.idToken)
        // {root:true} необходим потому что метод clearMessage из другого файла, а {root:true} ищет глобально
        commit('clearMessage', null, { root: true })
      } catch (error) {
        // {root:true} необходим потому что метод setMessage из другого файла, а {root:true} ищет глобально
        dispatch(
          'setMessage',
          {
            value: customError(error.response.data.error.message),
            type: 'danger',
          },
          { root: true },
        )
        console.log('Ошибка при логине', customError(error.response.data.error.message))
        throw new Error()
      }
    },
  },
  getters: {
    token(state) {
      return state.token
    },
    // Одно подчёркивание — это соглашение, используемое некоторыми программистами на JavaScript для указания другим программистам, что им следует «игнорировать эту привязку/параметр».
    isAuthenticated(_, getters) {
      return !!getters.token // Двойное отрицание чтобы приводить к противоположному булевому значения
    },
  },
}
