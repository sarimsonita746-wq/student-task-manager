<script setup>
import { computed } from 'vue'
import { useTasks } from '../stores/tasks'

const { tasks, completedCount, pendingCount } = useTasks()

// គណនាភាគរយនៃកិច្ចការដែលបានធ្វើរួច
const completionRate = computed(() => {
  if (!tasks.value.length) return 0
  return Math.round((completedCount.value / tasks.value.length) * 100)
})
</script>

<template>
  <div class="dashboard-wrapper">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <span class="eyebrow badge">YOUR PERSONAL STUDY SPACE</span>
        <h1>Make today<br /><span class="gradient-text">count.</span></h1>
        <p class="hero-copy">Organize your study life, stay consistent, and achieve your goals one task at a time.</p>
        <div class="hero-actions">
          <RouterLink class="button button-primary" to="/tasks">
            Manage my tasks <span class="arrow">→</span>
          </RouterLink>
        </div>
      </div>

     <div class="hero-visual" aria-hidden="true">
  <!-- ផ្ទាំងស្រមោលខាងក្រោយ -->
  <div class="visual-backdrop"></div>

  <!-- កាត UI សំខាន់បែប Glassmorphism -->
  <div class="focus-widget">
    <div class="widget-top">
      <div class="ring-wrapper">
        <svg class="progress-ring" viewBox="0 0 64 64">
          <circle class="ring-bg" cx="32" cy="32" r="26" />
          <circle
            class="ring-fill"
            cx="32"
            cy="32"
            r="26"
            :stroke-dasharray="163.36"
            :stroke-dashoffset="163.36 - (163.36 * completionRate) / 100"
          />
        </svg>
        <span class="ring-text">{{ completionRate }}%</span>
      </div>

      <div class="widget-heading">
        <span class="status-pill">● Daily Goal</span>
        <h3>Stay focused</h3>
        <p>{{ pendingCount }} task{{ pendingCount === 1 ? '' : 's' }} left today</p>
      </div>
    </div>

    <!-- បង្ហាញ Task បន្ទាប់ជាក់ស្តែង ឬសារលើកទឹកចិត្ត -->
    <div class="widget-preview">
      <div class="preview-item done">
        <span class="mini-check">✓</span>
        <span>Plan today's study session</span>
      </div>
      <div class="preview-item active">
        <span class="mini-dot"></span>
        <span>{{ tasks.find(t => !t.completed)?.title || 'All caught up for today!' }}</span>
      </div>
    </div>
  </div>
</div>

    </section>

    <!-- Progress / Stats Section -->
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">AT A GLANCE</p>
          <h2>Your progress</h2>
        </div>
        <RouterLink class="text-link" to="/tasks">View all tasks <span>→</span></RouterLink>
      </div>

      <!-- Progress Bar -->
      <div class="progress-overview">
        <div class="progress-header">
          <span>Overall Completion</span>
          <strong>{{ completionRate }}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: `${completionRate}%` }"></div>
        </div>
      </div>

      <div class="stats-grid">
        <article class="stat-card">
          <div class="stat-icon purple">▤</div>
          <div class="stat-info">
            <p>Total tasks</p>
            <strong>{{ tasks.length }}</strong>
          </div>
        </article>

        <article class="stat-card">
          <div class="stat-icon orange">◷</div>
          <div class="stat-info">
            <p>Pending</p>
            <strong>{{ pendingCount }}</strong>
          </div>
        </article>

        <article class="stat-card">
          <div class="stat-icon green">✓</div>
          <div class="stat-info">
            <p>Completed</p>
            <strong>{{ completedCount }}</strong>
          </div>
        </article>
      </div>
    </section>

    <!-- Recent Activity Section -->
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">RECENT ACTIVITY</p>
          <h2>Recent tasks</h2>
        </div>
      </div>

      <div class="task-list">
        <div
          v-for="task in tasks.slice(0, 3)"
          :key="task.id"
          class="task-row"
          :class="{ 'is-completed': task.completed }"
        >
          <div class="task-left">
            <span class="task-status" :class="{ done: task.completed }">
              {{ task.completed ? '✓' : '' }}
            </span>
            <span class="task-title" :class="{ 'task-done': task.completed }">
              {{ task.title }}
            </span>
          </div>
          <span class="category-pill">{{ task.category }}</span>
        </div>

        <!-- Empty State -->
        <div v-if="!tasks.length" class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>No tasks yet</h3>
          <p>Your study space is clean. Add your first task to get started!</p>
          <RouterLink class="button button-secondary" to="/tasks">+ Create a task</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Variables & Base */
.dashboard-wrapper {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --bg-surface: #ffffff;
  --bg-subtle: #f8fafc;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --radius-lg: 20px;
  --radius-md: 14px;
  
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: var(--text-main);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

/* Typography */
.eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--primary);
  margin-bottom: 0.4rem;
  text-transform: uppercase;
}

.eyebrow.badge {
  display: inline-block;
  background: #eef2ff;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

h1 {
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0 0 1rem;
}

.gradient-text {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
}

/* Hero Section */
.hero {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: 2rem;
  background: linear-gradient(145deg, #ffffff 0%, #f5f3ff 100%);
  border: 1px solid #e0e7ff;
  border-radius: 24px;
  padding: 2.75rem;
  margin-bottom: 2.5rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.08);
}

.hero-copy {
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.6;
  max-width: 420px;
  margin-bottom: 1.75rem;
}

/* Buttons */
.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.button-primary {
  background: var(--primary);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
}

.button-primary:hover {
  background: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.45);
}

.button-primary .arrow {
  transition: transform 0.2s ease;
}

.button-primary:hover .arrow {
  transform: translateX(4px);
}

.button-secondary {
  background: #f1f5f9;
  color: var(--text-main);
  margin-top: 1rem;
}

.button-secondary:hover {
  background: #e2e8f0;
}

/* Hero Artwork */
/* Hero Visual (ជំនួស .hero-art ចាស់) */
.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
}

.visual-backdrop {
  position: absolute;
  inset: 12px;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  border-radius: 24px;
  transform: rotate(3deg);
  opacity: 0.14;
  transition: transform 0.35s ease;
}

.hero:hover .visual-backdrop {
  transform: rotate(5deg) scale(1.02);
}

.focus-widget {
  position: relative;
  width: 100%;
  max-width: 340px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border: 1px solid #e0e7ff;
  border-radius: 22px;
  padding: 1.35rem;
  box-shadow:
    0 20px 35px -12px rgba(79, 70, 229, 0.14),
    0 4px 12px rgba(15, 23, 42, 0.04);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.hero:hover .focus-widget {
  transform: translateY(-4px);
}

.widget-top {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid #f1f5f9;
}

/* Circular Progress Ring */
.ring-wrapper {
  position: relative;
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}

.progress-ring {
  width: 64px;
  height: 64px;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: #eef2ff;
  stroke-width: 6;
}

.ring-fill {
  fill: none;
  stroke: #6366f1;
  stroke-width: 6;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.6s ease;
}

.ring-text {
  position: absolute;
  font-size: 0.85rem;
  font-weight: 800;
  color: #4f46e5;
}

.widget-heading {
  text-align: left;
}

.status-pill {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #10b981;
  background: #ecfdf5;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  margin-bottom: 0.3rem;
}

.widget-heading h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: #0f172a;
}

.widget-heading p {
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  color: #64748b;
}

/* Mini Preview List */
.widget-preview {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding-top: 1rem;
}

.preview-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.75rem;
  border-radius: 11px;
  font-size: 0.82rem;
  font-weight: 500;
  text-align: left;
}

.preview-item span:last-child {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-item.done {
  background: #f8fafc;
  color: #94a3b8;
  text-decoration: line-through;
}

.preview-item.active {
  background: #eef2ff;
  color: #3730a3;
  font-weight: 600;
}

.mini-check {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: #10b981;
  color: white;
  font-size: 0.65rem;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.mini-dot {
  width: 8px;
  height: 8px;
  margin: 0 5px;
  border-radius: 50%;
  background: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
  flex-shrink: 0;
}


.art-glow {
  position: absolute;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%);
  border-radius: 50%;
}

.art-circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 2px dashed #c7d2fe;
  animation: spinSlow 25s linear infinite;
}

.art-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  border-radius: 16px;
}

.main-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.25rem;
  animation: float 4s ease-in-out infinite;
}

.main-card b {
  display: block;
  font-size: 0.95rem;
  color: var(--text-main);
}

.main-card small {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.art-check {
  width: 36px;
  height: 36px;
  background: #10b981;
  color: white;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-weight: bold;
}

.floating-badge {
  bottom: 18px;
  right: 12px;
  padding: 0.5rem 0.9rem;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  animation: float 4s ease-in-out infinite reverse;
}

.art-star {
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 1.5rem;
  color: #f59e0b;
}

/* Sections */
.section-block {
  margin-bottom: 2.5rem;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 1.25rem;
}

.text-link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: gap 0.2s ease;
}

.text-link:hover {
  gap: 0.55rem;
}

/* Progress Bar */
.progress-overview {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
  color: var(--text-muted);
}

.progress-header strong {
  color: var(--primary);
}

.progress-track {
  height: 8px;
  background: #f1f5f9;
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  border-radius: 999px;
  transition: width 0.5s ease;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.25rem;
  font-weight: bold;
}

.stat-icon.purple { background: #eef2ff; color: #6366f1; }
.stat-icon.orange { background: #fff7ed; color: #f97316; }
.stat-icon.green  { background: #ecfdf5; color: #10b981; }

.stat-info p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.stat-info strong {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--text-main);
}

/* Task List */
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.task-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
  transition: all 0.2s ease;
}

.task-row:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
}

.task-row.is-completed {
  background: var(--bg-subtle);
}

.task-left {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.task-status {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 2px solid #cbd5e1;
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: bold;
  color: white;
  transition: all 0.2s ease;
}

.task-status.done {
  background: #10b981;
  border-color: #10b981;
}

.task-title {
  font-weight: 500;
  color: var(--text-main);
}

.task-done {
  text-decoration: line-through;
  color: var(--text-muted);
}

.category-pill {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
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
  font-size: 2.5rem;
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

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 2rem;
    text-align: center;
  }
  .hero-copy {
    margin-inline: auto;
  }
  .hero-art {
    height: 180px;
  }
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
