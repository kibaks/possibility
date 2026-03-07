/**
 * API Menus & Éléments de menu - IndexedDB
 * Gestion des menus (en-tête, pied de page, etc.) et de leurs liens.
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

const DEFAULT_MENU_NAME = "Menu principal";
const LOCATIONS = [
  { id: "header", label: "En-tête du site" },
  { id: "footer", label: "Pied de page" },
];

/** Liste tous les menus */
export async function getAllMenus() {
  const list = await runRead(STORES.menus, (store) => store.getAll());
  if (list.length === 0) {
    const defaultMenu = { id: "main", name: DEFAULT_MENU_NAME, locationId: "header" };
    await runWrite(STORES.menus, (store) => store.put(defaultMenu));
    return [defaultMenu];
  }
  return list;
}

/** Récupère un menu par id */
export async function getMenuById(id) {
  return runRead(STORES.menus, (store) => store.get(id));
}

/** Enregistre un menu (création ou mise à jour). Retourne le menu enregistré. */
export async function saveMenu(menu) {
  const payload = {
    id: menu.id || crypto.randomUUID(),
    name: menu.name ?? "Sans nom",
    locationId: menu.locationId ?? "header",
  };
  await runWrite(STORES.menus, (store) => store.put(payload));
  return payload;
}

/** Supprime un menu et tous ses éléments */
export async function deleteMenu(id) {
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  const items = await getMenuItems(id);
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.menus, STORES.menuItems], "readwrite");
    const menuStore = tx.objectStore(STORES.menus);
    const itemStore = tx.objectStore(STORES.menuItems);
    menuStore.delete(id);
    items.forEach((item) => itemStore.delete(item.id));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/** Liste les emplacements disponibles */
export function getMenuLocations() {
  return LOCATIONS;
}

/** Tous les éléments d'un menu (triés par order, avec hiérarchie parent/enfant) */
export async function getMenuItems(menuId) {
  const all = await runRead(STORES.menuItems, (store) => store.getAll());
  return all
    .filter((item) => item.menuId === menuId)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** Enregistre un élément de menu */
export async function saveMenuItem(item) {
  const payload = {
    id: item.id || crypto.randomUUID(),
    menuId: item.menuId ?? "",
    label: item.label ?? "",
    url: item.url ?? "#",
    order: item.order ?? 0,
    parentId: item.parentId ?? null,
    target: item.target ?? "_self",
  };
  return runWrite(STORES.menuItems, (store) => store.put(payload));
}

/** Supprime un élément de menu */
export async function deleteMenuItem(id) {
  return runWrite(STORES.menuItems, (store) => store.delete(id));
}

/** Réordonne les éléments d'un menu (tableau d'ids dans l'ordre voulu) */
export async function reorderMenuItems(menuId, orderedIds) {
  const items = await getMenuItems(menuId);
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.menuItems, "readwrite");
    const store = tx.objectStore(STORES.menuItems);
    orderedIds.forEach((id, index) => {
      const item = items.find((i) => i.id === id);
      if (item) store.put({ ...item, order: index });
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
