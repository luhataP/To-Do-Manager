<script setup lang="ts">
import { ref } from 'vue'
import type { Task } from '../types/task'
import { Status } from '../types/task'

const emit = defineEmits<{
  (e: 'add-task', task: Task): void
}>()

const newTitle = ref('')
const error = ref('')

function submitTask() {
  if (!newTitle.value.trim()) {
    error.value = 'Le titre est obligatoire'
    return
  }

  const newTask: Task = {
    id: Date.now(),
    name: newTitle.value.trim(),
    status: Status.TODO
  }

  emit('add-task', newTask)
  newTitle.value = ''
  error.value = ''
}
</script>

<template>
  <form @submit.prevent="submitTask" class="task-form">
    <input
      type="text"
      v-model="newTitle"
      placeholder="Ajouter une tâche"
      aria-label="Titre de la tâche"
    />
    <button type="submit">Ajouter</button>
    <p v-if="error" class="error-message">{{ error }}</p>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.task-form input {
  padding: 0.6rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.task-form button {
  padding: 0.6rem 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.error-message {
  color: #e74c3c;
  font-size: 0.9rem;
}
</style>