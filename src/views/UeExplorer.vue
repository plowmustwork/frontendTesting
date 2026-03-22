<template>
  <div class="page">
    <div class="page-header">
      <h1>UE <em style="font-style:italic;color:var(--accent)">Explorer</em></h1>
      <p>Rechercher les unités d'enseignement d'un étudiant par semestre</p>
    </div>

    <!-- Search form -->
    <div class="card search-card">
      <div class="search-form">
        <div class="form-group" style="flex:1">
          <label class="form-label">Mail étudiant</label>
          <input
            v-model="mail"
            class="form-input"
            type="email"
            placeholder="prenom.nom@etud.univ-jfc.fr"
            @keyup.enter="search"
          />
        </div>
        <div class="form-group" style="width:130px">
          <label class="form-label">Semestre</label>
          <select v-model="semestre" class="form-select">
            <option v-for="s in semestres" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>
        <div class="form-group" style="justify-content:flex-end;padding-top:4px">
          <button class="btn btn-primary" @click="search" :disabled="loading">
            <span v-if="loading" class="spinner"></span>
            <span>{{ loading ? 'Recherche...' : 'Rechercher' }}</span>
          </button>
        </div>
      </div>

      <transition name="fade">
        <div v-if="error" class="alert alert-error" style="margin-top:14px">⚠ {{ error }}</div>
      </transition>
    </div>

    <!-- Results -->
    <transition name="fade">
      <div v-if="searched" class="results">
        <div class="results-header">
          <span class="results-label">Résultats — {{ semestre }}</span>
          <span class="badge badge-green" v-if="ues.length">{{ ues.length }} UE</span>
          <span class="badge badge-gray" v-else>Aucun résultat</span>
        </div>

        <!-- Empty -->
        <div v-if="!ues.length" class="empty-state card">
          <div class="empty-icon">◎</div>
          <div>Aucune UE trouvée pour cet étudiant en {{ semestre }}.</div>
        </div>

        <!-- UE list -->
        <div v-else class="ue-list">
          <div
            v-for="(ue, i) in ues"
            :key="ue.idUE"
            class="ue-card card"
            :class="{ open: openUe === ue.idUE }"
            :style="`animation-delay:${i * 50}ms`"
          >
            <div class="ue-header" @click="toggleUe(ue.idUE)">
              <div class="ue-left">
                <span class="ue-code">{{ ue.idUE }}</span>
                <span class="ue-title">{{ ue.intitule }}</span>
              </div>
              <div class="ue-right">
                <span class="badge badge-gray" style="margin-right:8px">
                  {{ ue.enseignements?.length || 0 }} ens.
                </span>
                <span class="ue-chevron">{{ openUe === ue.idUE ? '▲' : '▼' }}</span>
              </div>
            </div>

            <!-- Enseignements panel -->
            <transition name="slide">
              <div v-if="openUe === ue.idUE" class="ens-panel">
                <div class="ens-inner">
                  <div v-if="!ue.enseignements?.length" class="ens-empty">
                    Aucun enseignement rattaché.
                  </div>
                  <div
                    v-for="ens in ue.enseignements"
                    :key="ens.code"
                    class="ens-row"
                  >
                    <span class="ens-code">{{ ens.code }}</span>
                    <span class="ens-sep">—</span>
                    <span class="ens-libelle">{{ ens.libelle }}</span>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getUesByEtudiant } from '../services/api.js'

const mail = ref('')
const semestre = ref('S5')
const semestres = ['S1','S2','S3','S4','S5','S6']
const ues = ref([])
const loading = ref(false)
const error = ref('')
const searched = ref(false)
const openUe = ref(null)

async function search() {
  if (!mail.value.trim()) { error.value = 'Veuillez saisir un mail.'; return }
  error.value = ''
  loading.value = true
  searched.value = false
  openUe.value = null
  try {
    ues.value = await getUesByEtudiant(mail.value.trim(), semestre.value)
    searched.value = true
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

function toggleUe(id) {
  openUe.value = openUe.value === id ? null : id
}
</script>

<style scoped>
.search-card { padding: 24px; margin-bottom: 28px; }
.search-form { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; }

.results-header {
  display: flex; align-items: center; gap: 10px;
  margin-bottom: 16px;
}
.results-label { font-size: 12px; font-weight: 600; color: var(--text2); text-transform: uppercase; letter-spacing: 0.05em; }

.ue-list { display: flex; flex-direction: column; gap: 8px; }

.ue-card { overflow: hidden; animation: fadeUp 0.3s ease both; }

.ue-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 18px; cursor: pointer;
  transition: background 0.15s;
  gap: 12px;
}
.ue-header:hover { background: var(--surface2); }

.ue-left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }

.ue-code {
  font-size: 11px; font-weight: 600;
  color: var(--accent);
  background: var(--accent-light);
  padding: 3px 10px; border-radius: 4px;
  white-space: nowrap; flex-shrink: 0;
}

.ue-title { font-size: 13px; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.ue-right { display: flex; align-items: center; flex-shrink: 0; }
.ue-chevron { font-size: 10px; color: var(--muted); }

.ens-panel { border-top: 1px solid var(--border); }
.ens-inner { padding: 14px 18px; display: flex; flex-direction: column; gap: 8px; }

.ens-row {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 12px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 12px;
}
.ens-code { font-weight: 500; color: var(--accent2); white-space: nowrap; min-width: 130px; }
.ens-sep { color: var(--muted); }
.ens-libelle { color: var(--text); }
.ens-empty { font-size: 12px; color: var(--muted); font-style: italic; padding: 4px 0; }

.empty-state {
  padding: 48px 20px; text-align: center;
  font-size: 13px; color: var(--text2);
}
.empty-icon { font-size: 32px; margin-bottom: 12px; opacity: 0.3; }

.slide-enter-active, .slide-leave-active { transition: opacity 0.2s, transform 0.2s; }
.slide-enter-from { opacity: 0; transform: translateY(-6px); }
.slide-leave-to { opacity: 0; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
