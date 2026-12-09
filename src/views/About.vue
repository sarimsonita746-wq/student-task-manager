<template>
  <div class="about-wrapper">
    <!-- ក្បាលទំព័រ -->
    <section class="page-intro">
      <span class="eyebrow badge">អំពីពួកយើង</span>
      <h1>រៀនដោយឆ្លាតវៃ<span class="gradient-text">មិនមែនរៀនទាំងលំបាក</span></h1>
      <p class="subtitle">
        កន្លែងដ៏ស្ងប់ស្ងាត់ និងគ្មានការរំខាន ដែលបង្កើតឡើងដើម្បីជួយសិស្សានុសិស្សរៀបចំផែនការ កសាងទម្លាប់ល្អ និងសម្រេចវឌ្ឍនភាពជាប្រចាំ។
      </p>
    </section>

    <!-- គោលបំណង និងលក្ខណៈពិសេស -->
    <section class="about-grid">
      <article class="panel about-card">
      
        <h2>គោលបំណងរបស់យើង</h2>
        <p>
          StudyFlow ជួយសិស្សានុសិស្សក្នុងការតាមដានកិច្ចការសាលា ផែនការសិក្សា និងគោលដៅប្រចាំថ្ងៃនៅក្នុងកន្លែងតែមួយយ៉ាងងាយស្រួល។
        </p>
      </article>

      <article class="panel about-card">
     
        <h2>ភាពសាមញ្ញ និងរហ័ស</h2>
        <p>
          បង្កើតកិច្ចការក្នុងរយៈពេលប៉ុន្មានវិនាទី បែងចែកតាមប្រភេទ កំណត់កាលបរិច្ឆេទច្បាស់លាស់ និងធីកបញ្ចប់នៅពេលអ្នកធ្វើរួច។
        </p>
      </article>
    </section>

    <!-- បច្ចេកវិទ្យាដែលបានប្រើ -->
    <section class="panel tech-panel">
      <div class="tech-header">
        <div>
          <p class="eyebrow">បច្ចេកវិទ្យាខាងក្រោយ</p>
          <h2>បច្ចេកវិទ្យាដែលបានប្រើប្រាស់</h2>
          <p class="tech-desc">អភិវឌ្ឍឡើងដោយឧបករណ៍គេហទំព័រទំនើប និងស្រាល ដើម្បីឱ្យដំណើរការលឿន និងរក្សាទិន្នន័យក្នុងម៉ាស៊ីនផ្ទាល់។</p>
        </div>
      </div>

      <div class="tech-list">
        <div class="tech-pill">
          <span class="dot vue"></span>
          <span>Vue 3</span>
        </div>
        <div class="tech-pill">
          <span class="dot router"></span>
          <span>Vue Router</span>
        </div>
        <div class="tech-pill">
          <span class="dot js"></span>
          <span>JavaScript</span>
        </div>
        <div class="tech-pill">
          <span class="dot css"></span>
          <span>CSS ទំនើប</span>
        </div>
        <div class="tech-pill">
          <span class="dot storage"></span>
          <span>Local Storage</span>
        </div>
      </div>
    </section>

    <!-- ផ្ទាំងជំរុញការចាប់ផ្តើម -->
    <section class="cta-banner">
      <div class="cta-content">
        <h3>ត្រៀមខ្លួនរៀបចំការសិក្សារបស់អ្នកហើយឬនៅ?</h3>
        <p>ចូលទៅកាន់កន្លែងការងាររបស់អ្នក ហើយបន្ថែមកិច្ចការដំបូងនៅថ្ងៃនេះ។</p>
      </div>
      <RouterLink class="button button-primary" to="/tasks">
        ចាប់ផ្តើមឥឡូវនេះ <span>→</span>
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.about-wrapper {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --bg-surface: #ffffff;
  --bg-subtle: #f8fafc;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --radius-lg: 20px;

  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: var(--text-main);
}

.eyebrow {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--primary);
  margin: 0 0 0.35rem;
}

.eyebrow.badge {
  display: inline-block;
  background: #eef2ff;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

h1 {
  font-size: clamp(2rem, 4vw, 2.85rem);
  font-weight: 700;
  line-height: 1.25;
  margin: 0 0 1rem;
}

.gradient-text {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.75;
  max-width: 600px;
  margin: 0;
}

.page-intro {
  margin-bottom: 2.5rem;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.panel {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 2rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.about-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.07);
}

.icon-box {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
}

.icon-box.purple {
  background: #eef2ff;
}

.icon-box.amber {
  background: #fffbeb;
}

.about-card h2,
.tech-panel h2 {
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0 0 0.65rem;
}

.about-card p {
  color: var(--text-muted);
  line-height: 1.75;
  margin: 0;
  font-size: 0.96rem;
}

.tech-panel {
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
  margin-bottom: 1.5rem;
}

.tech-desc {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin: 0 0 1.5rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1rem;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #334155;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
  transition: all 0.2s ease;
}

.tech-pill:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
  color: var(--primary);
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot.vue     { background: #10b981; }
.dot.router  { background: #3b82f6; }
.dot.js      { background: #f59e0b; }
.dot.css     { background: #8b5cf6; }
.dot.storage { background: #ec4899; }

.cta-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  background: linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%);
  border: 1px solid #e0e7ff;
  border-radius: var(--radius-lg);
  padding: 1.75rem 2rem;
}

.cta-content h3 {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 0.25rem;
  color: var(--text-main);
}

.cta-content p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--text-muted);
}

.button-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.4rem;
  border-radius: 12px;
  background: var(--primary);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
  transition: all 0.2s ease;
}

.button-primary:hover {
  background: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.45);
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
  .cta-banner {
    flex-direction: column;
    text-align: center;
  }
  .button-primary {
    width: 100%;
    justify-content: center;
  }
}
</style>
