/**
 * API Catégories - CRUD IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

export async function getAllCategories() {
  return runRead(STORES.categories, (store) => store.getAll());
}

export async function getCategoryById(id) {
  return runRead(STORES.categories, (store) => store.get(id));
}

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

export async function saveCategory(cat) {
  const payload = {
    id: cat.id || crypto.randomUUID(),
    name: cat.name ?? "",
    slug: cat.slug || slugify(cat.name || ""),
    parentId: cat.parentId ?? null,
    description: cat.description ?? "",
  };
  return runWrite(STORES.categories, (store) => store.put(payload));
}

export async function deleteCategory(id) {
  return runWrite(STORES.categories, (store) => store.delete(id));
}
