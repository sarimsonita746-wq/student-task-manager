<template>
  <div class="app-shell">
    <!-- របារខាងលើ -->
    <header class="topbar">
      <div class="topbar-inner">
        <RouterLink class="brand" to="/">
          <span class="brand-mark">✓</span>
          <span class="brand-text">Study<span class="brand-accent">Flow</span></span>
        </RouterLink>

        <nav class="navigation" aria-label="ម៉ឺនុយមេ">
          <RouterLink class="nav-link" to="/">ផ្ទាំងគ្រប់គ្រង</RouterLink>
          <RouterLink class="nav-link" to="/tasks">កិច្ចការ</RouterLink>
          <RouterLink class="nav-link" to="/schedule">កាលវិភាគ</RouterLink>
          <RouterLink class="nav-link" to="/notes">កំណត់ត្រា</RouterLink>
          <RouterLink class="nav-link" to="/focus">ផ្តោតអារម្មណ៍</RouterLink>
          <RouterLink class="nav-link" to="/stats">ស្ថិតិ</RouterLink>
          <RouterLink class="nav-link" to="/about">អំពីកម្មវិធី</RouterLink>
        </nav>
      </div>
    </header>

    <!-- ផ្នែកបង្ហាញទំព័រ -->
    <main class="page-container">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- បាតទំព័រ -->
    <footer class="footer">
      <div class="footer-inner">
        <p>បង្កើតឡើងដោយសម្រាប់សិស្សានុសិស្ស · <strong>StudyFlow</strong></p>
        <span class="footer-sub">រក្សាការផ្តោតអារម្មណ៍ និងភាពទៀងទាត់ជានិច្ច</span>
      </div>
    </footer>
  </div>
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: #f8fafc;
  color: #0f172a;
  font-family: 'Kantumruy Pro', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}
</style>

<style scoped>
.app-shell {
  --primary: #6366f1;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at top right, #f5f3ff 0%, #f8fafc 45%);
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
}

.topbar-inner {
  max-width: 960px;
  margin: 0 auto;
  padding: 0.85rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--text-main);
  font-weight: 700;
  font-size: 1.25rem;
}

.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  display: grid;
  place-items: center;
  box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
}

.brand-accent {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.navigation {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: #f1f5f9;
  padding: 0.3rem;
  border-radius: 12px;
}

.nav-link {
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-muted);
  padding: 0.45rem 0.95rem;
  border-radius: 9px;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--text-main);
}

.nav-link.router-link-exact-active {
  background: #ffffff;
  color: var(--primary);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
}

.page-container {
  flex: 1;
  width: 100%;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.footer {
  margin-top: 3rem;
  border-top: 1px solid var(--border-color);
  background: rgba(255, 255, 255, 0.6);
  padding: 1.5rem;
}

.footer-inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.footer-inner p {
  margin: 0;
}

.footer-inner strong {
  color: var(--text-main);
}

.footer-sub {
  font-size: 0.82rem;
  opacity: 0.85;
}

@media (max-width: 600px) {
  .topbar-inner {
    flex-direction: column;
    padding: 0.75rem 1rem;
  }

  .navigation {
    width: 100%;
    justify-content: space-between;
  }

  .nav-link {
    flex: 1;
    text-align: center;
    padding: 0.45rem 0.5rem;
    font-size: 0.85rem;
  }

  .footer-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
