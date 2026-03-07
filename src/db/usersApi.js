/**
 * API Utilisateurs - CRUD IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

export async function getAllUsers() {
  return runRead(STORES.users, (store) => store.getAll());
}

export async function getUserById(id) {
  return runRead(STORES.users, (store) => store.get(id));
}

export async function saveUser(user) {
  const payload = {
    id: user.id || crypto.randomUUID(),
    nom: user.nom ?? "",
    email: user.email ?? "",
    role: user.role ?? "Utilisateur",
    actif: user.actif !== false,
    createdAt: user.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return runWrite(STORES.users, (store) => store.put(payload));
}

export async function deleteUser(id) {
  return runWrite(STORES.users, (store) => store.delete(id));
}

export async function deleteUsers(ids) {
  const db = await import("./indexedDB.js").then((m) => m.openDB());
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.users, "readwrite");
    const store = tx.objectStore(STORES.users);
    ids.forEach((id) => store.delete(id));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
