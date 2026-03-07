/**
 * API Thème & Personnalisation - IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

const DEFAULTS = {
  primaryColor: "#0284c7",
  secondaryColor: "#0f172a",
  fontHeading: "system-ui",
  fontBody: "system-ui",
  borderRadius: "0.75rem",
  headerStyle: "default",
};

export async function getTheme() {
  const rows = await runRead(STORES.theme, (store) => store.getAll());
  const map = {};
  rows.forEach((r) => (map[r.key] = r.value));
  return { ...DEFAULTS, ...map };
}

export async function setThemeOption(key, value) {
  return runWrite(STORES.theme, (store) => store.put({ key, value }));
}

export async function setTheme(options) {
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.theme, "readwrite");
    const store = tx.objectStore(STORES.theme);
    Object.entries(options).forEach(([key, value]) => store.put({ key, value }));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export { DEFAULTS };
