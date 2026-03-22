<template>
  <div class="page">
    <div class="page-header">
      <h1>Import <em style="font-style:italic;color:var(--accent2)">UE</em></h1>
      <p>Importer un fichier Excel pour ajouter des UE et enseignements</p>
    </div>

    <div class="card import-card">
      <!-- Drop zone -->
      <div
        class="drop-zone"
        :class="{ dragging, 'has-file': file }"
        @dragover.prevent="dragging = true"
        @dragleave="dragging = false"
        @drop.prevent="onDrop"
        @click="$refs.fileInput.click()"
      >
        <input ref="fileInput" type="file" accept=".xlsx" hidden @change="onFileChange" />

        <div v-if="!file" class="drop-content">
          <div class="drop-icon">↑</div>
          <div class="drop-text">Glissez votre fichier Excel ici</div>
          <div class="drop-sub">ou cliquez pour sélectionner — .xlsx uniquement</div>
        </div>

        <div v-else class="file-info">
          <div class="file-icon">📊</div>
          <div>
            <div class="file-name">{{ file.name }}</div>
            <div class="file-size">{{ formatSize(file.size) }}</div>
          </div>
          <button class="remove-btn" @click.stop="removeFile">✕</button>
        </div>
      </div>

      <!-- Info box -->
      <div class="info-hint">
        <span class="hint-icon">ℹ</span>
        <span>Le fichier doit contenir <strong>Promotion, Semestre et Année</strong> en ligne 1 — le format est extrait automatiquement.</span>
      </div>

      <!-- Action -->
      <div class="import-actions">
        <button class="btn btn-primary" @click="doImport" :disabled="!file || loading">
          <span v-if="loading" class="spinner"></span>
          <span>{{ loading ? 'Import en cours...' : 'Lancer l\'import' }}</span>
        </button>
      </div>

      <transition name="fade">
        <div v-if="result" :class="['alert', result.ok ? 'alert-success' : 'alert-error']" style="margin-top:16px">
          {{ result.ok ? '✓' : '⚠' }} {{ result.msg }}
        </div>
      </transition>
    </div>

    <!-- Instructions -->
    <div class="card instructions-card">
      <div class="instructions-title">Format attendu du fichier</div>
      <div class="instructions-grid">
        <div class="inst-row inst-header">
          <span>idUE</span><span>intitule</span><span>enseignements</span>
        </div>
        <div class="inst-row">
          <span class="mono">E3-1-ISI1</span>
          <span>Génie Logiciel & Info</span>
          <span class="mono muted">E3-1-ISI1-1|Génie Logiciel;E3-1-ISI1-2|BDD</span>
        </div>
        <div class="inst-row">
          <span class="mono">E3-1-PTJ</span>
          <span>Projet tuteuré</span>
          <span class="muted fst-italic">— vide si pas d'enseignements</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { importUeExcel } from '../services/api.js'

const file = ref(null)
const dragging = ref(false)
const loading = ref(false)
const result = ref(null)

function onFileChange(e) {
  file.value = e.target.files[0] || null
  result.value = null
}

function onDrop(e) {
  dragging.value = false
  const f = e.dataTransfer.files[0]
  if (f && f.name.endsWith('.xlsx')) { file.value = f; result.value = null }
}

function removeFile() { file.value = null; result.value = null }

function formatSize(bytes) {
  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(1)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

async function doImport() {
  if (!file.value) return
  loading.value = true
  result.value = null
  try {
    const msg = await importUeExcel(file.value)
    result.value = { ok: true, msg }
    file.value = null
  } catch (e) {
    result.value = { ok: false, msg: e.message }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.import-card { padding: 28px; margin-bottom: 20px; }

.drop-zone {
  border: 2px dashed var(--border2);
  border-radius: var(--radius);
  padding: 40px 24px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
  margin-bottom: 16px;
}
.drop-zone:hover, .drop-zone.dragging { border-color: var(--accent2); background: var(--accent2-light); }
.drop-zone.has-file { border-style: solid; border-color: var(--accent); background: var(--accent-light); }

.drop-icon { font-size: 32px; color: var(--muted); margin-bottom: 10px; }
.drop-text { font-size: 14px; font-weight: 500; color: var(--text); }
.drop-sub { font-size: 12px; color: var(--muted); margin-top: 4px; }

.file-info { display: flex; align-items: center; gap: 14px; justify-content: center; }
.file-icon { font-size: 28px; }
.file-name { font-weight: 500; font-size: 13px; }
.file-size { font-size: 11px; color: var(--muted); }

.remove-btn {
  background: none; border: 1px solid var(--border2); border-radius: 50%;
  width: 24px; height: 24px; font-size: 11px; cursor: pointer;
  color: var(--muted); display: flex; align-items: center; justify-content: center;
  margin-left: 8px;
}
.remove-btn:hover { background: var(--error-light); border-color: var(--error); color: var(--error); }

.info-hint {
  display: flex; align-items: flex-start; gap: 10px;
  background: var(--surface2); border-radius: var(--radius-sm);
  padding: 12px 14px; font-size: 12px; color: var(--text2);
  margin-bottom: 20px;
}
.hint-icon { font-size: 14px; flex-shrink: 0; margin-top: 1px; }

.import-actions { display: flex; justify-content: flex-end; }

/* Instructions */
.instructions-card { padding: 24px; }
.instructions-title { font-weight: 600; font-size: 13px; margin-bottom: 14px; }

.instructions-grid { border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; font-size: 12px; }

.inst-row {
  display: grid; grid-template-columns: 140px 200px 1fr;
  gap: 0; border-bottom: 1px solid var(--border);
}
.inst-row:last-child { border-bottom: none; }
.inst-row > span { padding: 10px 14px; border-right: 1px solid var(--border); }
.inst-row > span:last-child { border-right: none; }

.inst-header { background: var(--surface2); font-weight: 600; color: var(--text2); }
.mono { font-family: monospace; }
.muted { color: var(--muted); }
.fst-italic { font-style: italic; }
</style>
