<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useTasks } from '../stores/tasks'

const { tasks, toggleTask } = useTasks()

const modes = {
  focus: { label: 'ម៉ោងផ្តោតអារម្មណ៍', minutes: 25, color: '#6366f1' },
  short: { label: 'សម្រាកខ្លី', minutes: 5, color: '#10b981' },
  long: { label: 'សម្រាកវែង', minutes: 15, color: '#8b5cf6' }
}

const currentMode = ref('focus')
const secondsLeft = ref(modes.focus.minutes * 60)
const isRunning = ref(false)
const selectedTaskId = ref('')
let timerInterval = null

const pendingTasks = computed(() => tasks.value.filter((t) => !t.completed))
const activeTask = computed(() => tasks.value.find((t) => t.id === selectedTaskId.value))

const totalSeconds = computed(() => modes[currentMode.value].minutes * 60)
const progressPercent = computed(() => {
  return ((totalSeconds.value - secondsLeft.value) / totalSeconds.value) * 100
})

const formattedTime = computed(() => {
  const mins = Math.floor(secondsLeft.value / 60)
  const secs = secondsLeft.value % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
})

function switchMode(modeKey) {
  pauseTimer()
  currentMode.value = modeKey
  secondsLeft.value = modes[modeKey].minutes * 60
}

function startTimer() {
  if (isRunning.value) return
  isRunning.value = true
  timerInterval = setInterval(() => {
    if (secondsLeft.value > 0) {
      secondsLeft.value--
    } else {
      pauseTimer()
    }
  }, 1000)
}

function pauseTimer() {
  isRunning.value = false
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

function resetTimer() {
  pauseTimer()
  secondsLeft.value = modes[currentMode.value].minutes * 60
}

onUnmounted(() => {
  pauseTimer()
})
</script>

<template>
  <div class="focus-wrapper">
    <section class="page-intro">
      <span class="eyebrow badge">បច្ចេកទេស POMODORO</span>
      <h1>ម៉ោងផ្តោតអារម្មណ៍<span class="gradient-dot"></span></h1>
      <p class="subtitle">បែងចែកពេលវេលាសិក្សា និងពេលសម្រាកឱ្យមានតុល្យភាព ដើម្បីទទួលបានប្រសិទ្ធភាពខ្ពស់។</p>
    </section>

    <section class="timer-card">
      <!-- ប៊ូតុងជ្រើសរើសប្រភេទម៉ោង -->
      <div class="mode-tabs">
        <button
          v-for="(item, key) in modes"
          :key="key"
          type="button"
          class="mode-btn"
          :class="{ active: currentMode === key }"
          @click="switchMode(key)"
        >
          {{ item.label }}
        </button>
      </div>

      <!-- រង្វង់នាឡិកា -->
      <div class="clock-container">
        <svg class="clock-svg" viewBox="0 0 220 220">
          <circle class="clock-bg" cx="110" cy="110" r="96" />
          <circle
            class="clock-progress"
            cx="110"
            cy="110"
            r="96"
            :style="{
              stroke: modes[currentMode].color,
              strokeDasharray: 603.18,
              strokeDashoffset: 603.18 - (603.18 * progressPercent) / 100
            }"
          />
        </svg>
        <div class="clock-display">
          <span class="time-text">{{ formattedTime }}</span>
          <span class="mode-caption">{{ isRunning ? 'កំពុងដំណើរការ...' : modes[currentMode].label }}</span>
        </div>
      </div>

      <!-- ប៊ូតុងបញ្ជា -->
      <div class="timer-controls">
        <button
          v-if="!isRunning"
          type="button"
          class="button button-primary"
          @click="startTimer"
        >
          ▶ ចាប់ផ្តើម
        </button>
        <button
          v-else
          type="button"
          class="button button-warning"
          @click="pauseTimer"
        >
          ⏸ ផ្អាកសិន
        </button>
        <button type="button" class="button button-secondary" @click="resetTimer">
          ↻ កំណត់ឡើងវិញ
        </button>
      </div>

      <!-- ជ្រើសរើសកិច្ចការដែលកំពុងធ្វើ -->
      <div class="task-selector">
        <label for="focus-task">កិច្ចការដែលកំពុងផ្តោតអារម្មណ៍ធ្វើ៖</label>
        <select id="focus-task" v-model="selectedTaskId">
          <option value="">-- ជ្រើសរើសកិច្ចការពីបញ្ជីរបស់អ្នក --</option>
          <option v-for="task in pendingTasks" :key="task.id" :value="task.id">
            {{ task.title }} ({{ task.category }})
          </option>
        </select>

        <div v-if="activeTask" class="active-task-box">
          <div>
            <span class="pill">{{ activeTask.category }}</span>
            <strong>{{ activeTask.title }}</strong>
          </div>
          <button
            type="button"
            class="done-btn"
            @click="toggleTask(activeTask.id); selectedTaskId = ''"
          >
            ✓ បញ្ចប់កិច្ចការនេះ
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.focus-wrapper {
  --primary: #6366f1;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;

  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: var(--text-main);
}

.page-intro {
  margin-bottom: 2rem;
}

.eyebrow.badge {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--primary);
  background: #eef2ff;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

h1 {
  font-size: clamp(2rem, 4vw, 2.65rem);
  font-weight: 700;
  line-height: 1.25;
  margin: 0 0 0.5rem;
}

.gradient-dot {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  color: var(--text-muted);
  font-size: 1rem;
  margin: 0;
}

.timer-card {
  max-width: 560px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 2.25rem 2rem;
  text-align: center;
  box-shadow: 0 12px 32px -12px rgba(99, 102, 241, 0.12);
}

.mode-tabs {
  display: inline-flex;
  background: #f1f5f9;
  padding: 0.35rem;
  border-radius: 14px;
  gap: 0.3rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}

.mode-btn {
  border: none;
  background: transparent;
  padding: 0.5rem 0.95rem;
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-btn.active {
  background: #ffffff;
  color: var(--primary);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
}

.clock-container {
  position: relative;
  width: 220px;
  height: 220px;
  margin: 0 auto 2rem;
  display: grid;
  place-items: center;
}

.clock-svg {
  width: 220px;
  height: 220px;
  transform: rotate(-90deg);
}

.clock-bg {
  fill: none;
  stroke: #f1f5f9;
  stroke-width: 10;
}

.clock-progress {
  fill: none;
  stroke-width: 10;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.5s linear, stroke 0.3s ease;
}

.clock-display {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.time-text {
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--text-main);
  line-height: 1.1;
}

.mode-caption {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 0.35rem;
}

.timer-controls {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.button {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button-primary {
  background: var(--primary);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
}

.button-primary:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

.button-warning {
  background: #f59e0b;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(245, 158, 11, 0.35);
}

.button-secondary {
  background: #f1f5f9;
  color: #334155;
}

.button-secondary:hover {
  background: #e2e8f0;
}

.task-selector {
  border-top: 1px solid #f1f5f9;
  padding-top: 1.5rem;
  text-align: left;
}

.task-selector label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
}

.task-selector select {
  width: 100%;
  height: 44px;
  padding: 0 0.9rem;
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.92rem;
  background: #f8fafc;
}

.active-task-box {
  margin-top: 1rem;
  padding: 0.9rem 1rem;
  background: #eef2ff;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.active-task-box .pill {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  background: #ffffff;
  color: var(--primary);
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  margin-right: 0.5rem;
}

.done-btn {
  border: none;
  background: #10b981;
  color: #ffffff;
  padding: 0.5rem 0.9rem;
  border-radius: 9px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.done-btn:hover {
  background: #059669;
}
</style>
