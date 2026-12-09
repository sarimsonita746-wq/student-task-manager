<script setup>
import { computed, ref } from 'vue'
import { useTasks } from '../stores/tasks'

const { tasks, addTask, toggleTask, deleteTask, updateTask } = useTasks()

const title = ref('')
const category = ref('Study')
const dueDate = ref('')
const filter = ref('All')
const editingId = ref(null)
const editingTitle = ref('')

// គណនាចំនួន Task សម្រាប់បង្ហាញលើ Filter Tabs
const counts = computed(() => ({
  All: tasks.value.length,
  Pending: tasks.value.filter(t => !t.completed).length,
  Completed: tasks.value.filter(t => t.completed).length
}))

const filteredTasks = computed(() => {
  if (filter.value === 'Pending') return tasks.value.filter(task => !task.completed)
  if (filter.value === 'Completed') return tasks.value.filter(task => task.completed)
  return tasks.value
})

function submitTask() {
  if (!title.value.trim()) return
  addTask({ title: title.value.trim(), category: category.value, dueDate: dueDate.value })
  title.value = ''
  category.value = 'Study'
  dueDate.value = ''
}

function startEdit(task) {
  editingId.value = task.id
  editingTitle.value = task.title
}

function saveEdit(id) {
  if (editingTitle.value.trim()) {
    updateTask(id, { title: editingTitle.value.trim() })
  }
  editingId.value = null
}
</script>

<template>
  <div class="tasks-wrapper">
    <!-- Page Header -->
    <section class="page-intro">
      <span class="eyebrow badge">STAY ORGANIZED</span>
      <h1>My tasks<span class="gradient-dot">.</span></h1>
      <p class="subtitle">Write it down, make a plan, and get it done one step at a time.</p>
    </section>

    <!-- Add New Task Card -->
    <section class="panel add-panel">
      <div class="panel-header">
        <h2>Create a new task</h2>
      </div>
      <form class="task-form" @submit.prevent="submitTask">
        <label class="field field-wide">
          <span>Task name</span>
          <input
            v-model="title"
            type="text"
            placeholder="e.g. Study Vue Router & Pinia..."
            required
          />
        </label>

        <label class="field">
          <span>Category</span>
          <select v-model="category">
            <option value="Study">📚 Study</option>
            <option value="Assignment">📝 Assignment</option>
            <option value="Reading">📖 Reading</option>
            <option value="Personal">Personal</option>
          </select>
        </label>

        <label class="field">
          <span>Due date</span>
          <input v-model="dueDate" type="date" />
        </label>

        <button class="button button-primary add-button" type="submit">
          <span>+</span> Add task
        </button>
      </form>
    </section>

    <!-- Task List Section -->
    <section class="section-block tasks-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">YOUR TO-DO LIST</p>
          <h2>
            All tasks
            <span class="count-badge">{{ tasks.length }}</span>
          </h2>
        </div>

        <!-- Segmented Filter Tabs -->
        <div class="filter-tabs" role="tablist">
          <button
            v-for="item in ['All', 'Pending', 'Completed']"
            :key="item"
            type="button"
            class="tab-btn"
            :class="{ active: filter === item }"
            @click="filter = item"
          >
            {{ item }}
            <span class="tab-count">{{ counts[item] }}</span>
          </button>
        </div>
      </div>

      <div class="task-list">
        <div
          v-for="task in filteredTasks"
          :key="task.id"
          class="task-row"
          :class="{ 'is-completed': task.completed, 'is-editing': editingId === task.id }"
        >
          <!-- Checkbox Button -->
          <button
            type="button"
            class="task-status"
            :class="{ done: task.completed }"
            @click="toggleTask(task.id)"
            :aria-label="task.completed ? 'Mark pending' : 'Mark complete'"
          >
            <span v-if="task.completed">✓</span>
          </button>

          <!-- Task Content / Inline Edit -->
          <div class="task-main">
            <input
              v-if="editingId === task.id"
              v-model="editingTitle"
              class="edit-input"
              @keyup.enter="saveEdit(task.id)"
              @keyup.esc="editingId = null"
              autofocus
            />
            <span v-else class="task-title" :class="{ 'task-done': task.completed }">
              {{ task.title }}
            </span>

            <div class="task-meta">
              <span class="category-pill" :data-category="task.category">
                {{ task.category }}
              </span>
              <span v-if="task.dueDate" class="due-date">
                📅 Due {{ task.dueDate }}
              </span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="task-actions">
            <button
              type="button"
              class="icon-button"
              :class="{ 'save-btn': editingId === task.id }"
              @click="editingId === task.id ? saveEdit(task.id) : startEdit(task)"
              :title="editingId === task.id ? 'Save changes' : 'Edit task'"
              :aria-label="editingId === task.id ? 'Save task' : 'Edit task'"
            >
              {{ editingId === task.id ? '✓' : '✎' }}
            </button>
            <button
              type="button"
              class="icon-button delete-button"
              @click="deleteTask(task.id)"
              title="Delete task"
              aria-label="Delete task"
            >
              ×
            </button>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!filteredTasks.length" class="empty-state">
          <div class="empty-icon">🌿</div>
          <h3>Nothing here yet</h3>
          <p>
            {{
              filter === 'All'
                ? 'Enjoy the clear space! Add a task above to get started.'
                : `No ${filter.toLowerCase()} tasks found right now.`
            }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Variables & Layout */
.tasks-wrapper {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --bg-surface: #ffffff;
  --bg-subtle: #f8fafc;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --radius-lg: 20px;
  --radius-md: 12px;

  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: var(--text-main);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

/* Page Intro */
.page-intro {
  margin-bottom: 2rem;
}

.eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--primary);
  text-transform: uppercase;
  margin: 0 0 0.4rem;
}

.eyebrow.badge {
  display: inline-block;
  background: #eef2ff;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

h1 {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
}

.gradient-dot {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  color: var(--text-muted);
  font-size: 1.05rem;
  margin: 0;
}

/* Add Task Panel */
.add-panel {
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.05);
}

.panel-header h2 {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 1.25rem;
}

.task-form {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 1rem;
  align-items: end;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
}

.field input,
.field select {
  height: 44px;
  padding: 0 0.9rem;
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.95rem;
  color: var(--text-main);
  background: #ffffff;
  transition: all 0.2s ease;
  font-family: inherit;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.add-button {
  height: 44px;
  padding: 0 1.35rem;
  border: none;
  border-radius: var(--radius-md);
  background: var(--primary);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  transition: all 0.2s ease;
}

.add-button:hover {
  background: var(--primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
}

/* Section Heading & Filter Tabs */
.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.section-heading h2 {
  font-size: 1.45rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.count-badge {
  font-size: 0.85rem;
  font-weight: 700;
  background: #eef2ff;
  color: var(--primary);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.filter-tabs {
  display: inline-flex;
  background: #f1f5f9;
  padding: 0.3rem;
  border-radius: 12px;
  gap: 0.25rem;
}

.tab-btn {
  border: none;
  background: transparent;
  padding: 0.45rem 0.9rem;
  border-radius: 9px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: var(--text-main);
}

.tab-btn.active {
  background: #ffffff;
  color: var(--primary);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
}

.tab-count {
  font-size: 0.75rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: #e2e8f0;
  color: #475569;
}

.tab-btn.active .tab-count {
  background: #eef2ff;
  color: var(--primary);
}

/* Task List & Rows */
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.task-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 1rem 1.25rem;
  transition: all 0.2s ease;
}

.task-row:hover {
  border-color: #cbd5e1;
  transform: translateY(-1px);
  box-shadow: 0 6px 18px -6px rgba(15, 23, 42, 0.06);
}

.task-row.is-completed {
  background: var(--bg-subtle);
  border-color: #f1f5f9;
}

.task-row.is-editing {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

/* Custom Checkbox */
.task-status {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: 2px solid #cbd5e1;
  background: #ffffff;
  display: grid;
  place-items: center;
  font-size: 0.8rem;
  font-weight: 800;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.task-status:hover {
  border-color: var(--primary);
}

.task-status.done {
  background: #10b981;
  border-color: #10b981;
}

/* Task Info */
.task-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.task-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-main);
  word-break: break-word;
}

.task-done {
  text-decoration: line-through;
  color: var(--text-muted);
  font-weight: 500;
}

.edit-input {
  width: 100%;
  padding: 0.4rem 0.75rem;
  font-size: 0.95rem;
  font-weight: 500;
  border: 1.5px solid var(--primary);
  border-radius: 8px;
  outline: none;
  font-family: inherit;
}

.task-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
}

/* Category Color Pills */
.category-pill {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
}

.category-pill[data-category="Study"] {
  background: #eef2ff;
  color: #4f46e5;
}

.category-pill[data-category="Assignment"] {
  background: #fff7ed;
  color: #ea580c;
}

.category-pill[data-category="Reading"] {
  background: #ecfdf5;
  color: #059669;
}

.category-pill[data-category="Personal"] {
  background: #fdf2f8;
  color: #db2777;
}

.due-date {
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* Action Buttons */
.task-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.icon-button {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: #f8fafc;
  color: #64748b;
  font-size: 1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.icon-button:hover {
  background: #eef2ff;
  color: var(--primary);
  border-color: #e0e7ff;
}

.icon-button.save-btn {
  background: #ecfdf5;
  color: #10b981;
  border-color: #a7f3d0;
}

.icon-button.delete-button:hover {
  background: #fef2f2;
  color: #ef4444;
  border-color: #fecaca;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background: var(--bg-subtle);
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-lg);
}

.empty-icon {
  font-size: 2.25rem;
  margin-bottom: 0.5rem;
}

.empty-state h3 {
  margin: 0 0 0.35rem;
  font-size: 1.1rem;
}

.empty-state p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .task-form {
    grid-template-columns: 1fr;
  }
  .add-button {
    width: 100%;
    justify-content: center;
  }
}
</style>
