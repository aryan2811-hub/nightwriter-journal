// All data lives in the browser (localStorage). No backend, no database,
// no API keys — so hosting this project costs ₹0.
const ENTRIES_KEY = 'nightwriter_entries_v1';
const DRAFT_KEY = 'nightwriter_draft_v1';
const SOUND_KEY = 'nightwriter_sound_v1';

export function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(ENTRIES_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveEntries(entries) {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

export function loadDraft() {
  return localStorage.getItem(DRAFT_KEY) || '';
}

export function saveDraft(text) {
  if (text) localStorage.setItem(DRAFT_KEY, text);
  else localStorage.removeItem(DRAFT_KEY);
}

export function loadSound() {
  return localStorage.getItem(SOUND_KEY) !== 'off';
}

export function saveSound(on) {
  localStorage.setItem(SOUND_KEY, on ? 'on' : 'off');
}

export function nextFileNo(entries) {
  const max = entries.reduce((m, e) => Math.max(m, e.fileNo || 0), 0);
  return max + 1;
}

export function formatDate(date = new Date()) {
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }); // e.g. 23 Dec 2026
}

export function padFileNo(n) {
  return String(n).padStart(4, '0');
}
