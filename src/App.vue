<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">P</div>
        <div>
          <div class="logo-title">PTUT</div>
          <div class="logo-sub">Gestion pédagogique</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-label">Navigation</div>
        <router-link to="/" class="nav-item" exact-active-class="nav-item--active">
          <span class="nav-icon">◈</span> Dashboard
        </router-link>
        <router-link to="/ue" class="nav-item" active-class="nav-item--active">
          <span class="nav-icon">◉</span> UE Explorer
        </router-link>
        <router-link to="/import" class="nav-item" active-class="nav-item--active">
          <span class="nav-icon">↑</span> Import UE
        </router-link>
        <router-link to="/etudiants" class="nav-item" active-class="nav-item--active">
          <span class="nav-icon">◎</span> Étudiants
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <div class="api-badge">
          <span class="api-dot"></span>
          <span>ptut-v2.onrender.com</span>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <main class="main-content">
      <div class="content-inner">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.sidebar {
  width: 240px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px 20px;
  border-bottom: 1px solid var(--border);
}

.logo-icon {
  width: 36px; height: 36px;
  background: var(--accent);
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 600;
  flex-shrink: 0;
}

.logo-title { font-weight: 600; font-size: 15px; line-height: 1.2; }
.logo-sub { font-size: 11px; color: var(--muted); }

.sidebar-nav { flex: 1; padding: 20px 12px; display: flex; flex-direction: column; gap: 2px; }

.nav-section-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  padding: 0 8px;
  margin-bottom: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: var(--radius-sm);
  color: var(--text2);
  text-decoration: none;
  font-size: 13px;
  font-weight: 400;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover { background: var(--surface2); color: var(--text); }
.nav-item--active { background: var(--accent-light) !important; color: var(--accent) !important; font-weight: 500; }

.nav-icon { font-size: 14px; width: 18px; text-align: center; }

.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
}

.api-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted);
}

.api-dot {
  width: 6px; height: 6px;
  background: #2ecc71;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* Main */
.main-content { flex: 1; overflow-y: auto; min-width: 0; }
.content-inner { max-width: 900px; margin: 0 auto; padding: 0 32px; }
</style>
