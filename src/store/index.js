import { createStore, createLogger } from 'vuex'
import auth from './modules/auth'
import request from './modules/request'

const plugins = []

// Проверка режима разработки
if (import.meta.env.DEV) {
  plugins.push(createLogger())
}
export default createStore({
  plugins,
  state() {
    return {
      message: null,
      sidebar: false,
    }
  },
  mutations: {
    setMessage(state, message) {
      state.message = message
    },
    clearMessage(state) {
      state.message = null
    },
    openSidebar(state) {
      state.sidebar = true
    },
    closeSidebar(state) {
      state.sidebar = false
    },
  },
  actions: {
    setMessage({ commit }, message) {
      commit('setMessage', message)
      setTimeout(() => {
        commit('clearMessage')
      }, 4000)
    },
  },
  //Перед использованием необходимо зарегестрировать модуль
  modules: {
    auth,
    request,
  },
})
