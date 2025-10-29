<template>
  <AppPage back title="Ответы на вопросы">
    <QuestionItem
      v-for="question in questions"
      :key="question.title"
      :question="question"
    ></QuestionItem>
  </AppPage>
</template>

<script setup>
import QuestionItem from '@/components/question/QuestionItem.vue'
import AppPage from '@/components/UI/AppPage.vue'

const questions = [
  {
    title: 'Что есть в данной системе?',
    text: 'Тут есть все, для того, чтобы смотреть, какие заявки человек добавлял',
  },
  { title: 'Как тут работает авторизация?', text: 'Все реализовано через Firebase' },
]
</script>
