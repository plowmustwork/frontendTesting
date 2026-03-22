<template>
  <div class="page">
    <div class="page-header">
      <h1><em style="font-style:italic;color:#4f6ef0">Étudiants</em></h1>
      <p>Rechercher un étudiant ou en ajouter un nouveau</p>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <button :class="['tab', { active: tab === 'search' }]" @click="tab = 'search'">🔍 Rechercher</button>
      <button :class="['tab', { active: tab === 'add' }]" @click="tab = 'add'">+ Ajouter</button>
      <button :class="['tab', { active: tab === 'import' }]" @click="tab = 'import'">↑ Import Excel</button>
    </div>

    <!-- Search tab -->
    <div v-if="tab === 'search'" class="card tab-card">
      <div class="search-row">
        <div class="form-group" style="flex:1">
          <label class="form-label">Mail étudiant</label>
          <input v-model="searchMail" class="form-input" type="email" placeholder="prenom.nom@etud.univ-jfc.fr" @keyup.enter="searchEtudiant" />
        </div>
        <div class="form-group" style="padding-top:4px;justify-content:flex-end">
          <button class="btn btn-primary" @click="searchEtudiant" :disabled="searchLoading">
            <span v-if="searchLoading" class="spinner"></span>
            <span>Rechercher</span>
          </button>
        </div>
      </div>

      <transition name="fade">
        <div v-if="searchError" class="alert alert-error" style="margin-top:14px">⚠ {{ searchError }}</div>
      </transition>

      <transition name="fade">
        <div v-if="foundEtudiant" class="etudiant-result">
          <div class="etudiant-card">
            <div class="etudiant-avatar">{{ initials(foundEtudiant) }}</div>
            <div class="etudiant-info">
              <div class="etudiant-name">{{ foundEtudiant.prenom }} {{ foundEtudiant.nom }}</div>
              <div class="etudiant-mail">{{ foundEtudiant.mail }}</div>
              <div class="etudiant-meta">
                <span class="badge badge-green">{{ foundEtudiant.promotionNom || '—' }}</span>
                <span class="badge badge-gray" style="margin-left:6px">LV2: {{ foundEtudiant.lv2 || '—' }}</span>
                <span v-if="foundEtudiant.anneeDebut" class="badge badge-orange" style="margin-left:6px">
                  {{ foundEtudiant.anneeDebut }}-{{ foundEtudiant.anneeFin }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div v-else-if="searchDone && !foundEtudiant" class="alert alert-info" style="margin-top:14px">
          Aucun étudiant trouvé pour ce mail.
        </div>
      </transition>
    </div>

    <!-- Add tab -->
    <div v-if="tab === 'add'" class="card tab-card">
      <div class="add-form">
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Nom *</label>
            <input v-model="newEtudiant.nom" class="form-input" placeholder="Dupont" />
          </div>
          <div class="form-group">
            <label class="form-label">Prénom *</label>
            <input v-model="newEtudiant.prenom" class="form-input" placeholder="Alice" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Mail *</label>
          <input v-model="newEtudiant.mail" class="form-input" type="email" placeholder="alice.dupont@etud.univ-jfc.fr" />
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Promotion</label>
            <input v-model="newEtudiant.promotionNom" class="form-input" placeholder="FIE3" />
          </div>
          <div class="form-group">
            <label class="form-label">LV2</label>
            <input v-model="newEtudiant.lv2" class="form-input" placeholder="Espagnol" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Année début</label>
          <input v-model="newEtudiant.anneeDebut" class="form-input" placeholder="2025" />
        </div>

        <transition name="fade">
          <div v-if="addError" class="alert alert-error" style="margin-top:4px">⚠ {{ addError }}</div>
          <div v-else-if="addSuccess" class="alert alert-success" style="margin-top:4px">✓ Étudiant ajouté avec succès.</div>
        </transition>

        <div style="margin-top:20px;display:flex;justify-content:flex-end">
          <button class="btn btn-primary" @click="addEtudiant" :disabled="addLoading">
            <span v-if="addLoading" class="spinner"></span>
            <span>Ajouter l'étudiant</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Import tab -->
    <div v-if="tab === 'import'" class="card tab-card">
      <div
        class="drop-zone"
        :class="{ dragging: importDragging, 'has-file': importFile }"
        @dragover.prevent="importDragging = true"
        @dragleave="importDragging = false"
        @drop.prevent="onImportDrop"
        @click="$refs.importInput.click()"
      >
        <input ref="importInput" type="file" accept=".xlsx" hidden @change="onImportFileChange" />
        <div v-if="!importFile" class="drop-content">
          <div class="drop-icon">↑</div>
          <div class="drop-text">Glissez votre fichier Excel ici</div>
          <div class="drop-sub">.xlsx uniquement</div>
        </div>
        <div v-else class="file-info">
          <span>📊 {{ importFile.name }}</span>
          <button class="remove-btn" @click.stop="importFile = null">✕</button>
        </div>
      </div>

      <transition name="fade">
        <div v-if="importResult" :class="['alert', importResult.ok ? 'alert-success' : 'alert-error']" style="margin-top:14px">
          {{ importResult.ok ? '✓' : '⚠' }} {{ importResult.msg }}
        </div>
      </transition>

      <div style="margin-top:16px;display:flex;justify-content:flex-end">
        <button class="btn btn-primary" @click="doImportEtudiants" :disabled="!importFile || importLoading">
          <span v-if="importLoading" class="spinner"></span>
          <span>{{ importLoading ? 'Import...' : 'Lancer l\'import' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getEtudiantByMail, addEtudiant as apiAdd, importEtudiantsExcel } from '../services/api.js'

const tab = ref('search')

// Search
const searchMail = ref('')
const searchLoading = ref(false)
const searchError = ref('')
const foundEtudiant = ref(null)
const searchDone = ref(false)

async function searchEtudiant() {
  if (!searchMail.value.trim()) { searchError.value = 'Saisir un mail.'; return }
  searchError.value = ''; foundEtudiant.value = null; searchDone.value = false
  searchLoading.value = true
  try {
    foundEtudiant.value = await getEtudiantByMail(searchMail.value.trim())
    searchDone.value = true
  } catch (e) { searchError.value = e.message }
  finally { searchLoading.value = false }
}

function initials(e) {
  return `${(e.prenom||'?')[0]}${(e.nom||'?')[0]}`.toUpperCase()
}

// Add
const newEtudiant = ref({ nom:'', prenom:'', mail:'', promotionNom:'', lv2:'', anneeDebut:'' })
const addLoading = ref(false)
const addError = ref('')
const addSuccess = ref(false)

async function addEtudiant() {
  if (!newEtudiant.value.nom || !newEtudiant.value.prenom || !newEtudiant.value.mail) {
    addError.value = 'Nom, prénom et mail sont requis.'; return
  }
  addError.value = ''; addSuccess.value = false; addLoading.value = true
  try {
    await apiAdd(newEtudiant.value)
    addSuccess.value = true
    newEtudiant.value = { nom:'', prenom:'', mail:'', promotionNom:'', lv2:'', anneeDebut:'' }
  } catch (e) { addError.value = e.message }
  finally { addLoading.value = false }
}

// Import
const importFile = ref(null)
const importDragging = ref(false)
const importLoading = ref(false)
const importResult = ref(null)

function onImportFileChange(e) { importFile.value = e.target.files[0] || null; importResult.value = null }
function onImportDrop(e) {
  importDragging.value = false
  const f = e.dataTransfer.files[0]
  if (f && f.name.endsWith('.xlsx')) { importFile.value = f; importResult.value = null }
}

async function doImportEtudiants() {
  if (!importFile.value) return
  importLoading.value = true; importResult.value = null
  try {
    const msg = await importEtudiantsExcel(importFile.value)
    importResult.value = { ok: true, msg }
    importFile.value = null
  } catch (e) { importResult.value = { ok: false, msg: e.message } }
  finally { importLoading.value = false }
}
</script>

<style scoped>
.tabs { display: flex; gap: 4px; margin-bottom: 20px; }
.tab {
  padding: 9px 18px; border-radius: var(--radius-sm);
  border: 1px solid var(--border); background: var(--surface);
  font-family: 'Sora', sans-serif; font-size: 13px; cursor: pointer;
  color: var(--text2); transition: all 0.15s;
}
.tab:hover { background: var(--surface2); }
.tab.active { background: var(--accent-light); color: var(--accent); border-color: var(--accent); font-weight: 500; }

.tab-card { padding: 24px; }
.search-row { display: flex; gap: 12px; align-items: flex-end; }
.form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.add-form { display: flex; flex-direction: column; gap: 14px; }

.etudiant-result { margin-top: 20px; }
.etudiant-card {
  display: flex; align-items: center; gap: 16px;
  padding: 16px; background: var(--surface2);
  border-radius: var(--radius); border: 1px solid var(--border);
}
.etudiant-avatar {
  width: 44px; height: 44px; border-radius: 50%;
  background: #eef2ff; color: #4f6ef0;
  display: flex; align-items: center; justify-content: center;
  font-weight: 600; font-size: 15px; flex-shrink: 0;
}
.etudiant-name { font-weight: 600; font-size: 14px; }
.etudiant-mail { font-size: 12px; color: var(--muted); margin-top: 2px; }
.etudiant-meta { margin-top: 8px; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }

.drop-zone {
  border: 2px dashed var(--border2); border-radius: var(--radius);
  padding: 36px 24px; text-align: center; cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.drop-zone:hover, .drop-zone.dragging { border-color: var(--accent2); background: var(--accent2-light); }
.drop-zone.has-file { border-style: solid; border-color: var(--accent); background: var(--accent-light); }
.drop-icon { font-size: 28px; color: var(--muted); margin-bottom: 8px; }
.drop-text { font-size: 13px; font-weight: 500; }
.drop-sub { font-size: 11px; color: var(--muted); margin-top: 4px; }
.file-info { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 13px; }
.remove-btn {
  background: none; border: 1px solid var(--border2); border-radius: 50%;
  width: 22px; height: 22px; font-size: 10px; cursor: pointer; color: var(--muted);
}
</style>
