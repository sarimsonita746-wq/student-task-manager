<script setup>
import { computed } from 'vue'
import { useTasks } from '../stores/tasks'

const { tasks, completedCount, pendingCount } = useTasks()

const categories = [
  { name: 'ការសិក្សា', icon: '📚', color: '#6366f1' },
  { name: 'កិច្ចការសាលា', icon: '📝', color: '#f97316' },
  { name: 'ការអាន', icon: '📖', color: '#10b981' },
  { name: 'ផ្ទាល់ខ្លួន', icon: '', color: '#ec4899' }
]

const categoryStats = computed(() => {
  return categories.map((cat) => {
    const items = tasks.value.filter((t) => t.category === cat.name)
    const done = items.filter((t) => t.completed).length
    const percent = items.length ? Math.round((done / items.length) * 100) : 0
    return {
      ...cat,
      total: items.length,
      done,
      percent
    }
  })
})

const upcomingTasks = computed(() => {
  return tasks.value
    .filter((t) => !t.completed && t.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
})

const completionRate = computed(() => {
  if (!tasks.value.length) return 0
  return Math.round((completedCount.value / tasks.value.length) * 100)
})
</script>

<template>
  <div class="stats-wrapper">
    <section class="page-intro">
      <span class="eyebrow badge">របាយការណ៍វឌ្ឍនភាព</span>
      <h1>ស្ថិតិការសិក្សា<span class="gradient-dot"></span></h1>
      <p class="subtitle">តាមដានសមិទ្ធផលរបស់អ្នកតាមប្រភេទមុខវិជ្ជា និងកាលបរិច្ឆេទដែលជិតមកដល់។</p>
    </section>

    <!-- សង្ខេបទូទៅ -->
    <section class="summary-cards">
      <div class="panel summary-item">
        <span class="label">អត្រាសម្រេចការងារ</span>
        <strong class="value primary">{{ completionRate }}%</strong>
        <small>បានបញ្ចប់ {{ completedCount }} ក្នុងចំណោម {{ tasks.length }}</small>
      </div>
      <div class="panel summary-item">
        <span class="label">កិច្ចការនៅសល់</span>
        <strong class="value orange">{{ pendingCount }}</strong>
        <small>កំពុងរង់ចាំការបញ្ចប់</small>
      </div>
      <div class="panel summary-item">
        <span class="label">កិច្ចការមានថ្ងៃកំណត់</span>
        <strong class="value green">{{ upcomingTasks.length }}</strong>
        <small>ដែលមិនទាន់បានបញ្ចប់</small>
      </div>
    </section>

    <!-- វឌ្ឍនភាពតាមប្រភេទ -->
    <section class="panel category-panel">
      <h2>វឌ្ឍនភាពតាមប្រភេទកិច្ចការ</h2>
      <div class="category-list">
        <div v-for="cat in categoryStats" :key="cat.name" class="cat-row">
          <div class="cat-header">
            <span class="cat-title">{{ cat.icon }} {{ cat.name }}</span>
            <span class="cat-numbers">{{ cat.done }}/{{ cat.total }} ({{ cat.percent }}%)</span>
          </div>
          <div class="bar-track">
            <div
              class="bar-fill"
              :style="{ width: `${cat.percent}%`, backgroundColor: cat.color }"
            ></div>
          </div>
        </div>
      </div>
    </section>

    <!-- កិច្ចការជិតដល់ថ្ងៃកំណត់ -->
    <section class="panel upcoming-panel">
      <h2>កិច្ចការដែលមានកាលបរិច្ឆេទកំណត់</h2>
      <div v-if="upcomingTasks.length" class="upcoming-list">
        <div v-for="task in upcomingTasks" :key="task.id" class="upcoming-row">
          <div>
            <strong>{{ task.title }}</strong>
            <span class="cat-tag">{{ task.category }}</span>
          </div>
          <span class="date-badge">📅 {{ task.dueDate }}</span>
        </div>
      </div>
      <p v-else class="empty-note">មិនមានកិច្ចការដែលកំណត់កាលបរិច្ឆេទទុកនៅឡើយទេ។</p>
    </section>
  </div>
</template>

<style scoped>
.stats-wrapper {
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
  padding: 1.75rem;
  margin-bottom: 1.5rem;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.summary-item .label {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-muted);
}

.summary-item .value {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
}

.value.primary { color: #6366f1; }
.value.orange  { color: #f97316; }
.value.green   { color: #10b981; }

.summary-item small {
  font-size: 0.8rem;
  color: var(--text-muted);
}

h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 1.25rem;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.cat-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.92rem;
  font-weight: 600;
  margin-bottom: 0.45rem;
}

.cat-numbers {
  color: var(--text-muted);
}

.bar-track {
  height: 10px;
  background: #f1f5f9;
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.5s ease;
}

.upcoming-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.upcoming-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.1rem;
  background: #f8fafc;
  border-radius: 12px;
  gap: 1rem;
  flex-wrap: wrap;
}

.cat-tag {
  margin-left: 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: #eef2ff;
  color: var(--primary);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.date-badge {
  font-size: 0.85rem;
  font-weight: 600;
  color: #475569;
}

.empty-note {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.92rem;
}

@media (max-width: 768px) {
  .summary-cards {
    grid-template-columns: 1fr;
  }
}
</style>
