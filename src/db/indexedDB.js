/**
 * IndexedDB - Ouverture et accès base
 * API Promise-based pour ouvrir la base et obtenir des transactions.
 */

import { DB_NAME, DB_VERSION, STORES, INDEXES } from "./schema.js";

let dbInstance = null;

/**
 * Ouvre la base de données et crée les object stores si nécessaire.
 * @returns {Promise<IDBDatabase>}
 */
export function openDB() {
  if (dbInstance) return Promise.resolve(dbInstance);
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      dbInstance = request.result;
      resolve(dbInstance);
    };
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORES.users)) {
        const users = db.createObjectStore(STORES.users, { keyPath: "id" });
        users.createIndex("email", "email", { unique: true });
        users.createIndex("actif", "actif", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.articles)) {
        const articles = db.createObjectStore(STORES.articles, { keyPath: "id" });
        articles.createIndex("status", "status", { unique: false });
        articles.createIndex("authorId", "authorId", { unique: false });
        articles.createIndex("createdAt", "createdAt", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.categories)) {
        const categories = db.createObjectStore(STORES.categories, { keyPath: "id" });
        categories.createIndex("parentId", "parentId", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.settings)) {
        db.createObjectStore(STORES.settings, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(STORES.theme)) {
        db.createObjectStore(STORES.theme, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(STORES.widgetZones)) {
        db.createObjectStore(STORES.widgetZones, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORES.widgets)) {
        const widgets = db.createObjectStore(STORES.widgets, { keyPath: "id" });
        widgets.createIndex("zoneId", "zoneId", { unique: false });
        widgets.createIndex("order", "order", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.builderPages)) {
        db.createObjectStore(STORES.builderPages, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORES.menus)) {
        db.createObjectStore(STORES.menus, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORES.menuItems)) {
        const menuItems = db.createObjectStore(STORES.menuItems, { keyPath: "id" });
        menuItems.createIndex("menuId", "menuId", { unique: false });
        menuItems.createIndex("parentId", "parentId", { unique: false });
        menuItems.createIndex("order", "order", { unique: false });
      }
    };
  });
}

/**
 * Exécute une lecture sur un store (getAll ou get).
 * @param {string} storeName
 * @param {"readonly"|"readwrite"} mode
 * @param {(store: IDBObjectStore) => IDBRequest} fn
 */
export function runRead(storeName, fn) {
  return openDB().then((db) => {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const request = fn(store);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  });
}

/**
 * Exécute une écriture (add, put, delete).
 */
export function runWrite(storeName, fn) {
  return openDB().then((db) => {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const request = fn(store);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  });
}

export { STORES };
