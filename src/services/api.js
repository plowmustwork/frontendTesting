const BASE = '/api'

export async function getUesByEtudiant(mail, semestre) {
  const res = await fetch(`${BASE}/ue/etudiant?mail=${encodeURIComponent(mail)}&semestre=${semestre}`)
  if (res.status === 404) return []
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}

export async function importUeExcel(file) {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${BASE}/ue/import`, { method: 'POST', body: form })
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(msg || `Erreur ${res.status}`)
  }
  return res.text()
}

export async function getEtudiants() {
  const res = await fetch(`${BASE}/etudiants`)
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}

export async function getEtudiantByMail(mail) {
  const res = await fetch(`${BASE}/etudiants/mail?mail=${encodeURIComponent(mail)}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}

export async function addEtudiant(etudiant) {
  const res = await fetch(`${BASE}/etudiants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(etudiant)
  })
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}

export async function importEtudiantsExcel(file) {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${BASE}/etudiants/import`, { method: 'POST', body: form })
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(msg || `Erreur ${res.status}`)
  }
  return res.text()
}
