import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'studyflow-tasks'

const starterTasks = [
  { id: '1', title: 'Review JavaScript functions', category: 'Study', dueDate: '', completed: false },
  { id: '2', title: 'Finish Vue assignment', category: 'Assignment', dueDate: '', completed: false },
  { id: '3', title: 'Read chapter 2 notes', category: 'Reading', dueDate: '', completed: true }
]

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return [...starterTasks]

    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : [...starterTasks]
  } catch {
    return [...starterTasks]
  }
}

const tasks = ref(loadTasks())

watch(
  tasks,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error)
    }
  },
  { deep: true }
)

export function useTasks() {
  const completedCount = computed(() => tasks.value.filter((task) => task.completed).length)
  const pendingCount = computed(() => tasks.value.length - completedCount.value)

  function addTask({ title, category = 'Study', dueDate = '' }) {
    const cleanTitle = title?.trim()
    if (!cleanTitle) return

    const id = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

    tasks.value.unshift({
      id,
      title: cleanTitle,
      category,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString()
    })
  }

  function toggleTask(id) {
    const task = tasks.value.find((item) => item.id === id)
    if (task) task.completed = !task.completed
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  function updateTask(id, updates) {
    const task = tasks.value.find((item) => item.id === id)
    if (!task) return

    if (typeof updates.title === 'string') {
      const cleanTitle = updates.title.trim()
      if (!cleanTitle) return
      updates.title = cleanTitle
    }

    Object.assign(task, updates)
  }

  // លុប Task ដែលបានបញ្ចប់ទាំងអស់
  function clearCompleted() {
    tasks.value = tasks.value.filter((task) => !task.completed)
  }

  // កំណត់ទិន្នន័យគំរូឡើងវិញ
  function resetStarterTasks() {
    tasks.value = starterTasks.map((task) => ({ ...task }))
  }

  return {
    tasks,
    completedCount,
    pendingCount,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    clearCompleted,
    resetStarterTasks
  }
}
