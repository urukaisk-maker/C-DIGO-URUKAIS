const DB_NAME = 'urukais_campo_db', DB_VERSION = 1;
const STORES = ['tarjetas','taquigrafias','ventanas','borradores','config'];
let dbInstance = null;
export function initStorage() {
  return new Promise((res, rej) => {
    if (dbInstance) return res(dbInstance);
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => { const db = e.target.result; STORES.forEach(s => { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' }); }); };
    req.onsuccess = (e) => { dbInstance = e.target.result; res(dbInstance); };
    req.onerror = () => rej(req.error);
  });
}
const tx = (s, m='readonly') => dbInstance.transaction(s, m).objectStore(s);
export const putItem = (s, item) => new Promise((res, rej) => { const r = tx(s,'readwrite').put(item); r.onsuccess = () => res(item); r.onerror = () => rej(r.error); });
export const getItem = (s, id) => new Promise((res, rej) => { const r = tx(s).get(id); r.onsuccess = () => res(r.result||null); r.onerror = () => rej(r.error); });
export const getAll = (s) => new Promise((res, rej) => { const r = tx(s).getAll(); r.onsuccess = () => res(r.result||[]); r.onerror = () => rej(r.error); });
export const getAllTarjetas = () => getAll('tarjetas').then(l => l.sort((a,b) => (b.closedAt||'').localeCompare(a.closedAt||'')));
export async function exportAllJSON() { const o = {}; for (const s of STORES) o[s] = await getAll(s); return o; }
export async function importJSON(p) { for (const s of STORES) if (Array.isArray(p[s])) for (const i of p[s]) await putItem(s, i); }
export const resetAll = () => Promise.all(STORES.map(s => new Promise((res, rej) => { const r = tx(s,'readwrite').clear(); r.onsuccess = res; r.onerror = () => rej(r.error); })));
