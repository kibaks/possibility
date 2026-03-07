/**
 * API Réglages & Permaliens - IndexedDB (key/value)
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

const DEFAULTS = {
  siteTitle: "Possibility",
  tagline: "Solutions intégrées en RDC",
  permalinkStructure: "post", // post | category | day | month
  postsPerPage: "10",
  timezone: "Africa/Kinshasa",
};

export async function getSettings() {
  const rows = await runRead(STORES.settings, (store) => store.getAll());
  const map = {};
  rows.forEach((r) => (map[r.key] = r.value));
  return { ...DEFAULTS, ...map };
}

export async function setSetting(key, value) {
  return runWrite(STORES.settings, (store) => store.put({ key, value }));
}

export async function setSettings(entries) {
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.settings, "readwrite");
    const store = tx.objectStore(STORES.settings);
    Object.entries(entries).forEach(([key, value]) => store.put({ key, value }));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export { DEFAULTS };
