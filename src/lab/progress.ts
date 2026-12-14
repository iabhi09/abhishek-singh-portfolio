export type LabProgress = { completed: string[]; bestScores: Record<string, number> }
export const LAB_PROGRESS_KEY = 'as-fincrime-lab-progress-v2'
export const LAB_PROGRESS_EVENT = 'fincrime-lab-progress-change'
export const emptyLabProgress: LabProgress = { completed: [], bestScores: {} }

export function readLabProgress(): LabProgress {
 try {
  const raw = localStorage.getItem(LAB_PROGRESS_KEY)
  if (!raw) {
   const legacy = localStorage.getItem('as-fincrime-lab-progress-v1')
   if (!legacy) return emptyLabProgress
   const old = JSON.parse(legacy) as Partial<LabProgress>
   return { completed: Array.isArray(old.completed) ? old.completed : [], bestScores: old.bestScores && typeof old.bestScores === 'object' ? old.bestScores : {} }
  }
  const parsed = JSON.parse(raw) as Partial<LabProgress>
  return { completed: Array.isArray(parsed.completed) ? parsed.completed : [], bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {} }
 } catch { return emptyLabProgress }
}
export function writeLabProgress(progress: LabProgress) {
 try { localStorage.setItem(LAB_PROGRESS_KEY, JSON.stringify(progress)); window.dispatchEvent(new Event(LAB_PROGRESS_EVENT)) } catch { /* Progress remains available for this session. */ }
}
export function markLabComplete(id: string, score = 100) {
 const current = readLabProgress()
 writeLabProgress({ completed: current.completed.includes(id) ? current.completed : [...current.completed, id], bestScores: { ...current.bestScores, [id]: Math.max(current.bestScores[id] || 0, score) } })
}
export function resetLabZone(zone: 'investigation' | 'quality' | 'typology' | 'screening') {
 const current = readLabProgress()
 const prefixes: Record<typeof zone, string[]> = { investigation: ['investigation-'], quality: ['quality-'], typology: ['typ-'], screening: ['scr-'] }
 const matches = (id: string) => prefixes[zone].some(prefix => id.startsWith(prefix))
 writeLabProgress({ completed: current.completed.filter(id => !matches(id)), bestScores: Object.fromEntries(Object.entries(current.bestScores).filter(([id]) => !matches(id))) })
}
export function resetAllLabProgress() { writeLabProgress(emptyLabProgress) }
