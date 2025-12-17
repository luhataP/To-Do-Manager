<script setup lang="ts">
import type { Task } from '../types/task'
import { Status } from '../types/task'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  (e: 'delete', id: number): void
  (e: 'update', updatedTask: Task): void
}>()

function handleDelete() {
  emit('delete', props.task.id)
}

function handleStatusChange(event: Event) {
  const newStatus = (event.target as HTMLSelectElement).value as Status
  emit('update', { ...props.task, status: newStatus })
}
</script>

<template>
  <li class="task-item">
    <span>{{ task.name }}</span>
    <select :value="task.status" @change="handleStatusChange" aria-label="Changer le statut">
      <option :value="Status.TODO">À faire</option>
      <option :value="Status.IN_PROGRESS">En cours</option>
      <option :value="Status.DONE">Terminée</option>
    </select>
    <button @click="handleDelete" aria-label="Supprimer la tâche">🗑️</button>
  </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid #ccc;
}

select {
  padding: 0.3rem;
  border-radius: 4px;
}

button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
}
</style>