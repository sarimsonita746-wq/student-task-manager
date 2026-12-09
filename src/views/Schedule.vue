<script setup>
import { computed, ref, watch } from 'vue'

const SCHEDULE_KEY = 'studyflow-schedule'

const days = ['ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍', 'អាទិត្យ']

const starterSchedule = [
  { id: '1', day: 'ចន្ទ', time: '08:00 - 10:00', subject: 'អភិវឌ្ឍន៍គេហទំព័រ (Vue.js)', room: 'បន្ទប់ Lab 2' },
  { id: '2', day: 'ចន្ទ', time: '14:00 - 16:00', subject: 'ប្រព័ន្ធទិន្នន័យ (Database)', room: 'បន្ទប់ 304' },
  { id: '3', day: 'ពុធ', time: '09:00 - 11:00', subject: 'សន្តិសុខព័ត៌មានវិទ្យា', room: 'បន្ទប់ 201' },
  { id: '4', day: 'សៅរ៍', time: '19:30 - 21:00', subject: 'រំលឹកមេរៀន និងធ្វើលំហាត់', room: 'នៅផ្ទះ' }
]

function loadSchedule() {
  try {
    const saved = localStorage.getItem(SCHEDULE_KEY)
    const parsed = saved ? JSON.parse(saved) : null
    return Array.isArray(parsed) ? parsed : [...starterSchedule]
  } catch {
    return [...starterSchedule]
  }
}

const schedule = ref(loadSchedule())
const selectedDay = ref('ចន្ទ')
const newDay = ref('ចន្ទ')
const newTime = ref('')
const newSubject = ref('')
const newRoom = ref('')

watch(
  schedule,
  (val) => {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(val))
  },
  { deep: true }
)

const dayClasses = computed(() => {
  return schedule.value
    .filter((item) => item.day === selectedDay.value)
    .sort((a, b) => a.time.localeCompare(b.time))
})

function addClass() {
  if (!newTime.value.trim() || !newSubject.value.trim()) return
  schedule.value.push({
    id: `${Date.now()}`,
    day: newDay.value,
    time: newTime.value.trim(),
    subject: newSubject.value.trim(),
    room: newRoom.value.trim() || 'សិក្សាដោយខ្លួនឯង'
  })
  selectedDay.value = newDay.value
  newTime.value = ''
  newSubject.value = ''
  newRoom.value = ''
}

function removeClass(id) {
  schedule.value = schedule.value.filter((item) => item.id !== id)
}
</script>

<template>
  <div class="schedule-wrapper">
    <section class="page-intro">
      <span class="eyebrow badge">កាលវិភាគប្រចាំសប្តាហ៍</span>
      <h1>កាលវិភាគសិក្សា<span class="gradient-dot"></span></h1>
      <p class="subtitle">រៀបចំម៉ោងសិក្សា និងមុខវិជ្ជាប្រចាំថ្ងៃ ដើម្បីកុំឱ្យខកខានម៉ោងរៀនសំខាន់ៗ។</p>
    </section>

    <!-- ទម្រង់បន្ថែមម៉ោងសិក្សា -->
    <section class="panel add-schedule">
      <h2>បន្ថែមម៉ោងសិក្សាថ្មី</h2>
      <form class="schedule-form" @submit.prevent="addClass">
        <label class="field">
          <span>ថ្ងៃ</span>
          <select v-model="newDay">
            <option v-for="d in days" :key="d" :value="d">ថ្ងៃ{{ d }}</option>
          </select>
        </label>

        <label class="field">
          <span>ម៉ោងសិក្សា</span>
          <input v-model="newTime" type="text" placeholder="ឧ. 08:00 - 10:00" required />
        </label>

        <label class="field field-wide">
          <span>មុខវិជ្ជា / សកម្មភាព</span>
          <input v-model="newSubject" type="text" placeholder="ឧ. រៀនភាសាអង់គ្លេស" required />
        </label>

        <label class="field">
          <span>ទីតាំង / បន្ទប់</span>
          <input v-model="newRoom" type="text" placeholder="ឧ. បន្ទប់ 102" />
        </label>

        <button type="submit" class="button button-primary">+ បន្ថែម</button>
      </form>
    </section>

    <!-- ផ្ទាំងជ្រើសរើសថ្ងៃក្នុងសប្តាហ៍ -->
    <section class="schedule-board">
      <div class="day-tabs">
        <button
          v-for="day in days"
          :key="day"
          type="button"
          class="day-btn"
          :class="{ active: selectedDay === day }"
          @click="selectedDay = day"
        >
          ថ្ងៃ{{ day }}
          <span class="day-dot" v-if="schedule.some(s => s.day === day)"></span>
        </button>
      </div>

      <div class="class-list">
        <div v-for="item in dayClasses" :key="item.id" class="panel class-row">
          <div class="time-badge">🕒 {{ item.time }}</div>
          <div class="class-info">
            <h3>{{ item.subject }}</h3>
            <small>📍 {{ item.room }}</small>
          </div>
          <button
            type="button"
            class="delete-btn"
            title="លុបចេញពីកាលវិភាគ"
            @click="removeClass(item.id)"
          >
            ×
          </button>
        </div>

        <div v-if="!dayClasses.length" class="empty-state">
          <div class="empty-icon">🗓️</div>
          <h3>មិនមានកាលវិភាគសម្រាប់ថ្ងៃ{{ selectedDay }}ទេ</h3>
          <p>អ្នកអាចបន្ថែមម៉ោងសិក្សា ឬសម្រាកលំហែនៅថ្ងៃនេះបាន!</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.schedule-wrapper {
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

.panel {
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 1.5rem;
}

.add-schedule {
  margin-bottom: 2rem;
}

h2 {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 1.15rem;
}

.schedule-form {
  display: grid;
  grid-template-columns: 0.8fr 1fr 1.6fr 1fr auto;
  gap: 0.85rem;
  align-items: end;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #334155;
}

.field input,
.field select {
  height: 42px;
  padding: 0 0.85rem;
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.9rem;
  background: #ffffff;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--primary);
}

.button-primary {
  height: 42px;
  padding: 0 1.25rem;
  border: none;
  border-radius: 12px;
  background: var(--primary);
  color: #ffffff;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  white-space: nowrap;
}

.button-primary:hover {
  background: #4f46e5;
}

.day-tabs {
  display: flex;
  gap: 0.45rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 1.25rem;
}

.day-btn {
  position: relative;
  border: 1px solid var(--border-color);
  background: #ffffff;
  padding: 0.6rem 1.1rem;
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.day-btn.active {
  background: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.28);
}

.day-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  margin-left: 4px;
  vertical-align: middle;
}

.day-btn.active .day-dot {
  background: #ffffff;
}

.class-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.class-row {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.15rem 1.4rem;
}

.time-badge {
  background: #eef2ff;
  color: var(--primary);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.45rem 0.9rem;
  border-radius: 10px;
  white-space: nowrap;
}

.class-info {
  flex: 1;
}

.class-info h3 {
  margin: 0 0 0.2rem;
  font-size: 1.02rem;
  font-weight: 700;
}

.class-info small {
  color: var(--text-muted);
  font-size: 0.84rem;
}

.delete-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 9px;
  background: #f8fafc;
  color: #64748b;
  font-size: 1.1rem;
  cursor: pointer;
}

.delete-btn:hover {
  background: #fef2f2;
  color: #ef4444;
}

.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background: #f8fafc;
  border: 2px dashed var(--border-color);
  border-radius: 20px;
}

.empty-icon {
  font-size: 2.25rem;
  margin-bottom: 0.5rem;
}

.empty-state h3 {
  margin: 0 0 0.35rem;
  font-size: 1.05rem;
}

.empty-state p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

@media (max-width: 820px) {
  .schedule-form {
    grid-template-columns: 1fr;
  }
  .class-row {
    flex-wrap: wrap;
  }
}
</style>
