<script setup>
import { computed, ref, watch } from 'vue'

const NOTES_KEY = 'studyflow-notes'

const starterNotes = [
  {
    id: '1',
    title: 'មូលដ្ឋានគ្រឹះ Vue 3 Composition API',
    subject: 'ការសិក្សា',
    content: 'ប្រើ ref() សម្រាប់ទិន្នន័យតូចៗ (Primitive) និង computed() សម្រាប់គណនាទិន្នន័យដែលប្រែប្រួលដោយស្វ័យប្រវត្តិ។',
    updatedAt: 'ថ្ងៃនេះ'
  },
  {
    id: '2',
    title: 'គន្លឹះរៀនឱ្យចាំបានយូរ',
    subject: 'ការអាន',
    content: 'អានសង្ខេបឡើងវិញបន្ទាប់ពីរៀនចប់ ២៤ ម៉ោង និងសាកល្បងពន្យល់មេរៀននោះដោយពាក្យសម្តីខ្លួនឯង។',
    updatedAt: 'ម្សិលមិញ'
  }
]

function loadNotes() {
  try {
    const saved = localStorage.getItem(NOTES_KEY)
    const parsed = saved ? JSON.parse(saved) : null
    return Array.isArray(parsed) ? parsed : [...starterNotes]
  } catch {
    return [...starterNotes]
  }
}

const notes = ref(loadNotes())
const title = ref('')
const subject = ref('ការសិក្សា')
const content = ref('')
const searchQuery = ref('')

watch(
  notes,
  (val) => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(val))
  },
  { deep: true }
)

const filteredNotes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return notes.value
  return notes.value.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.subject.toLowerCase().includes(q)
  )
})

function addNote() {
  if (!title.value.trim() || !content.value.trim()) return
  notes.value.unshift({
    id: `${Date.now()}`,
    title: title.value.trim(),
    subject: subject.value,
    content: content.value.trim(),
    updatedAt: new Date().toLocaleDateString('km-KH')
  })
  title.value = ''
  content.value = ''
}

function deleteNote(id) {
  notes.value = notes.value.filter((n) => n.id !== id)
}
</script>

<template>
  <div class="notes-wrapper">
    <section class="page-intro">
      <span class="eyebrow badge">សៀវភៅកត់ត្រាឌីជីថល</span>
      <h1>កំណត់ត្រាមេរៀន<span class="gradient-dot"></span></h1>
      <p class="subtitle">កត់ត្រាចំណុចសំខាន់ៗ សង្ខេបមេរៀន និងរក្សាទុកគំនិតល្អៗរបស់អ្នកនៅទីនេះ។</p>
    </section>

    <!-- ប្រអប់សរសេរកំណត់ត្រាថ្មី -->
    <section class="panel note-editor">
      <h2>បង្កើតកំណត់ត្រាថ្មី</h2>
      <form class="note-form" @submit.prevent="addNote">
        <div class="form-row">
          <label class="field flex-2">
            <span>ចំណងជើងមេរៀន</span>
            <input v-model="title" type="text" placeholder="ឧ. រូបមន្ត CSS Grid និង Flexbox..." required />
          </label>
          <label class="field flex-1">
            <span>ប្រភេទ</span>
            <select v-model="subject">
              <option value="ការសិក្សា">📚 ការសិក្សា</option>
              <option value="កិច្ចការសាលា">📝 កិច្ចការសាលា</option>
              <option value="ការអាន">📖 ការអាន</option>
              <option value="ផ្ទាល់ខ្លួន">✨ ផ្ទាល់ខ្លួន</option>
            </select>
          </label>
        </div>

        <label class="field">
          <span>ខ្លឹមសារសង្ខេប</span>
          <textarea
            v-model="content"
            rows="3"
            placeholder="សរសេរចំណុចសំខាន់ៗនៃមេរៀនរបស់អ្នកនៅទីនេះ..."
            required
          ></textarea>
        </label>

        <div class="form-footer">
          <button type="submit" class="button button-primary">+ រក្សាទុកកំណត់ត្រា</button>
        </div>
      </form>
    </section>

    <!-- ស្វែងរក និងបង្ហាញបញ្ជីកំណត់ត្រា -->
    <section class="notes-section">
      <div class="section-top">
        <h2>កំណត់ត្រាទាំងអស់ ({{ filteredNotes.length }})</h2>
        <input
          v-model="searchQuery"
          type="search"
          class="search-input"
          placeholder="🔍 ស្វែងរកកំណត់ត្រា..."
        />
      </div>

      <div v-if="filteredNotes.length" class="notes-grid">
        <article v-for="note in filteredNotes" :key="note.id" class="panel note-card">
          <div class="note-card-top">
            <span class="subject-pill">{{ note.subject }}</span>
            <button
              type="button"
              class="delete-btn"
              title="លុបកំណត់ត្រា"
              @click="deleteNote(note.id)"
            >
              ×
            </button>
          </div>
          <h3>{{ note.title }}</h3>
          <p class="note-body">{{ note.content }}</p>
          <span class="note-date">📅 កត់ត្រា៖ {{ note.updatedAt }}</span>
        </article>
      </div>

      <div v-else class="empty-state">
        <p>មិនមានកំណត់ត្រាដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.notes-wrapper {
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
}

.note-editor {
  margin-bottom: 2.25rem;
  box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.05);
}

h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 1.15rem;
}

.note-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: flex;
  gap: 1rem;
}

.flex-2 { flex: 2; }
.flex-1 { flex: 1; }

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
}

.field input,
.field select,
.field textarea {
  padding: 0.65rem 0.9rem;
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.92rem;
  color: var(--text-main);
  background: #ffffff;
  transition: border-color 0.2s ease;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.14);
}

.form-footer {
  display: flex;
  justify-content: flex-end;
}

.button-primary {
  padding: 0.75rem 1.4rem;
  border: none;
  border-radius: 12px;
  background: var(--primary);
  color: #ffffff;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  transition: all 0.2s ease;
}

.button-primary:hover {
  background: #4f46e5;
  transform: translateY(-1px);
}

.section-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.section-top h2 {
  margin: 0;
}

.search-input {
  height: 40px;
  width: 260px;
  padding: 0 0.95rem;
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.88rem;
  background: #ffffff;
}

.search-input:focus {
  outline: none;
  border-color: var(--primary);
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.15rem;
}

.note-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.note-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px -8px rgba(15, 23, 42, 0.08);
}

.note-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.subject-pill {
  font-size: 0.75rem;
  font-weight: 600;
  background: #eef2ff;
  color: var(--primary);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.delete-btn {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 8px;
  background: #f8fafc;
  color: #64748b;
  font-size: 1.1rem;
  cursor: pointer;
}

.delete-btn:hover {
  background: #fef2f2;
  color: #ef4444;
}

.note-card h3 {
  margin: 0;
  font-size: 1.08rem;
  font-weight: 700;
}

.note-body {
  margin: 0;
  font-size: 0.92rem;
  color: #475569;
  line-height: 1.65;
  flex: 1;
  white-space: pre-line;
}

.note-date {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 0.35rem;
}

.empty-state {
  text-align: center;
  padding: 2.5rem;
  background: #f8fafc;
  border: 2px dashed var(--border-color);
  border-radius: 18px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
  }
  .notes-grid {
    grid-template-columns: 1fr;
  }
  .search-input {
    width: 100%;
  }
}
</style>
