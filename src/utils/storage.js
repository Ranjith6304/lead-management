
const KEY = 'leads.v1';

export function readAll() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function nextId(list) {
  const max = list.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0);
  return String(max + 1);
}
