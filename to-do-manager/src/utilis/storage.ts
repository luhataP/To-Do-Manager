import type { Task } from '../types/task'

const STORAGE_KEY = 'tasks'

export function loadTasks(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  try {
    return raw ? JSON.parse(raw) as Task[] : []
  } catch (e) {
    console.error('Erreur de parsing des tâches depuis localStorage :', e)
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}