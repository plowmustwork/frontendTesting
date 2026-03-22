<template>
  <div class="page">
    <div class="page-header">
      <h1>Bonjour 👋</h1>
      <p>Bienvenue sur la plateforme de gestion pédagogique PTUT.</p>
    </div>

    <div class="cards-grid">
      <router-link to="/ue" class="dash-card">
        <div class="dash-card-icon" style="background:#e8f4ee;color:#2d6a4f">◉</div>
        <div class="dash-card-body">
          <div class="dash-card-title">UE Explorer</div>
          <div class="dash-card-desc">Rechercher les UE d'un étudiant par semestre</div>
        </div>
        <div class="dash-card-arrow">→</div>
      </router-link>

      <router-link to="/import" class="dash-card">
        <div class="dash-card-icon" style="background:#fdf0e6;color:#e07a2f">↑</div>
        <div class="dash-card-body">
          <div class="dash-card-title">Import UE</div>
          <div class="dash-card-desc">Importer un fichier Excel d'enseignements</div>
        </div>
        <div class="dash-card-arrow">→</div>
      </router-link>

      <router-link to="/etudiants" class="dash-card">
        <div class="dash-card-icon" style="background:#eef2ff;color:#4f6ef0">◎</div>
        <div class="dash-card-body">
          <div class="dash-card-title">Étudiants</div>
          <div class="dash-card-desc">Rechercher et ajouter des étudiants</div>
        </div>
        <div class="dash-card-arrow">→</div>
      </router-link>
    </div>

    <div class="info-box card" style="margin-top:32px;padding:20px 24px;">
      <div style="font-weight:600;margin-bottom:6px;font-size:13px;">API connectée</div>
      <div style="font-size:12px;color:var(--text2);font-family:monospace">https://ptut-v2.onrender.com</div>
    </div>
  </div>
</template>

<style scoped>
.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }

.dash-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  color: var(--text);
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
  box-shadow: var(--shadow);
}
.dash-card:hover { border-color: var(--accent); box-shadow: var(--shadow-lg); transform: translateY(-2px); }

.dash-card-icon {
  width: 44px; height: 44px;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.dash-card-body { flex: 1; min-width: 0; }
.dash-card-title { font-weight: 600; font-size: 14px; }
.dash-card-desc { font-size: 12px; color: var(--text2); margin-top: 2px; }
.dash-card-arrow { color: var(--muted); font-size: 16px; }
</style>
