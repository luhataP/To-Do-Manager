<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import { loadTasks, saveTasks } from '../utilis/storage'
import type { Task } from '../types/task'
import { Status } from '../types/task'
import TaskItem from './TaskItem.vue'
import TaskForm from './TaskForm.vue'

const tasks = ref<Task[]>([])
const newTask = ref<string>('')

onMounted(() => {
  tasks.value = loadTasks()
})

watch(tasks, (newTasks: Task[]) => {
  saveTasks(newTasks)
}, { deep: true })

const addTask = (task: Task) => {
  tasks.value.push(task)
}

const removeTask = (id: string | number) => {
  tasks.value = tasks.value.filter(item => item.id !== id)
}

function updateTask(updated: Task) {
  const index = tasks.value.findIndex(t => t.id === updated.id)
  if (index !== -1) tasks.value[index] = updated
}

const selectedStatus = ref<'all' | Status>('all')

const filteredTasks = computed(() => {
  if (selectedStatus.value === 'all') return tasks.value
  return tasks.value.filter(task => task.status === selectedStatus.value)
})

</script>

<template>
<div class="task-list-container">
  <h1>Liste de tâches</h1>

<TaskForm 
@add-task="addTask"
 />

  <p v-if="tasks.length === 0">Pas de tâche disponible.</p>

  <ul class="task-list">
    <TaskItem
      v-for="task in filteredTasks"
      :key="task.id"
      :task="task"
      @delete="removeTask"
      @update="updateTask"
    />
  </ul>
  <select v-model="selectedStatus">
  <option value="all">Toutes</option>
  <option :value="Status.TODO">À faire</option>
  <option :value="Status.IN_PROGRESS">En cours</option>
  <option :value="Status.DONE">Terminée</option>
</select>
</div>
</template>

<style scoped>
.task-list-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1.5rem;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.task-list-container h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.task-list-container form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.task-list-container input[type="text"] {
  flex: 1;
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.task-list-container button[type="submit"] {
  padding: 0.6rem 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.task-list-container button[type="submit"]:hover {
  background-color: #369f6b;
}

ul.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #eee;
}

.task-item:last-child {
  border-bottom: none;
}

.task-item span {
  flex: 1;
  font-size: 1rem;
  color: #333;
}

.task-item select {
  margin: 0 1rem;
  padding: 0.3rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}

.task-item button {
  background: none;
  border: none;
  color: #e74c3c;
  font-size: 1.2rem;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.task-item button:hover {
  transform: scale(1.2);
}
</style>