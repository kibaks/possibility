/**
 * API Visual Builder (pages) - IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

/** Structure d'une page builder: { id, title, slug, sections[] } */
export async function getAllBuilderPages() {
  return runRead(STORES.builderPages, (store) => store.getAll());
}

export async function getBuilderPageById(id) {
  return runRead(STORES.builderPages, (store) => store.get(id));
}

export async function saveBuilderPage(page) {
  const payload = {
    id: page.id || crypto.randomUUID(),
    title: page.title ?? "Sans titre",
    slug: page.slug ?? "",
    sections: Array.isArray(page.sections) ? page.sections : [],
    updatedAt: new Date().toISOString(),
  };
  return runWrite(STORES.builderPages, (store) => store.put(payload));
}

export async function deleteBuilderPage(id) {
  return runWrite(STORES.builderPages, (store) => store.delete(id));
}
