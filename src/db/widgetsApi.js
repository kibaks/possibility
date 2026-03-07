/**
 * API Zones & Widgets - IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

const DEFAULT_ZONES = [
  { id: "header", name: "En-tête", description: "Zone au-dessus du contenu principal" },
  { id: "sidebar", name: "Barre latérale", description: "Colonne latérale" },
  { id: "footer", name: "Pied de page", description: "Zone sous le contenu" },
];

export async function getWidgetZones() {
  let zones = await runRead(STORES.widgetZones, (store) => store.getAll());
  if (!zones.length) {
    const db = await import("./indexedDB.js").then((m) => m.openDB());
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORES.widgetZones, "readwrite");
      const store = tx.objectStore(STORES.widgetZones);
      DEFAULT_ZONES.forEach((z) => store.put(z));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    zones = DEFAULT_ZONES;
  }
  return zones;
}

export async function getWidgetsByZone(zoneId) {
  const all = await runRead(STORES.widgets, (store) => store.getAll());
  return all.filter((w) => w.zoneId === zoneId).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function getAllWidgets() {
  return runRead(STORES.widgets, (store) => store.getAll());
}

export async function saveWidget(widget) {
  const payload = {
    id: widget.id || crypto.randomUUID(),
    zoneId: widget.zoneId ?? "",
    type: widget.type ?? "text",
    title: widget.title ?? "",
    config: widget.config ?? {},
    order: widget.order ?? 0,
  };
  return runWrite(STORES.widgets, (store) => store.put(payload));
}

export async function deleteWidget(id) {
  return runWrite(STORES.widgets, (store) => store.delete(id));
}

export async function reorderWidgets(zoneId, orderedIds) {
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  const widgets = await getWidgetsByZone(zoneId);
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.widgets, "readwrite");
    const store = tx.objectStore(STORES.widgets);
    orderedIds.forEach((id, index) => {
      const w = widgets.find((x) => x.id === id);
      if (w) store.put({ ...w, order: index });
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
